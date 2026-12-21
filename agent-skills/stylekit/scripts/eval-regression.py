#!/usr/bin/env python3
"""Offline Skill evaluation regression suite.

Runs deterministic eval-check fixtures (rules, missing requirements, forbidden
classes, dynamic-class inconclusive behavior and the documented full-page
scope limitation) plus a local baseline-vs-template fixture benchmark.

No model calls or network access. A pass does not prove generated UI quality;
it protects evaluator behavior and the fixture templates from regression.

Exit codes: 0 = all expectations matched, 1 = mismatch, 2 = fixture/runtime error.
"""

import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
EVAL_CHECK = HERE / "eval-check.py"
DEFAULT_FIXTURE = HERE / "fixtures" / "eval-regressions.json"
EXIT_BY_STATUS = {"pass": 0, "fail": 1, "inconclusive": 3}
STATUS_ORDER = {"pass", "fail", "inconclusive"}


def load_fixture(path: Path) -> dict:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise ValueError(f"cannot read regression fixture {path}: {error}") from error
    if not isinstance(data, dict) or data.get("schemaVersion") != "stylekit-eval-regressions-v1":
        raise ValueError("unsupported evaluation regression fixture schema")
    if not isinstance(data.get("specs"), dict) or not data["specs"]:
        raise ValueError("regression fixture has no specs")
    if not isinstance(data.get("cases"), list) or not data["cases"]:
        raise ValueError("regression fixture has no cases")
    return data


def write_specs(specs: dict, directory: Path) -> dict[str, Path]:
    paths = {}
    for slug, spec in specs.items():
        if not isinstance(spec, dict) or spec.get("slug") != slug:
            raise ValueError(f"fixture spec slug mismatch for {slug!r}")
        path = directory / f"{slug}.json"
        path.write_text(json.dumps(spec, ensure_ascii=False, indent=2), encoding="utf-8")
        paths[slug] = path
    return paths


def lint_case(spec_path: Path, slug: str, code: str, component: str | None, strict: bool) -> tuple[dict, int]:
    command = [sys.executable, str(EVAL_CHECK), slug, "--stdin", "--spec", str(spec_path), "--json"]
    if component:
        command.extend(["--component", component])
    if strict:
        command.append("--strict")
    proc = subprocess.run(command, input=code, text=True, capture_output=True, check=False)
    try:
        report = json.loads(proc.stdout)
    except json.JSONDecodeError as error:
        raise RuntimeError(f"eval-check returned non-JSON output: {proc.stdout!r} {proc.stderr!r}") from error
    status = report.get("status")
    expected_exit = EXIT_BY_STATUS.get(status)
    if expected_exit is None:
        raise RuntimeError(f"eval-check returned unknown status {status!r}: {proc.stdout!r}")
    if proc.returncode == 2:
        raise RuntimeError(f"eval-check rejected fixture {slug}: {proc.stderr.strip()}")
    if proc.returncode != expected_exit:
        raise RuntimeError(f"eval-check exit code {proc.returncode} disagrees with status {status!r}")
    return report, proc.returncode


def result_entry(kind: str, case_id: str, expected: str, actual: str, exit_code: int, report: dict, note: str | None = None) -> dict:
    entry = {
        "kind": kind,
        "id": case_id,
        "expected": expected,
        "actual": actual,
        "matched": expected == actual,
        "exitCode": exit_code,
        "violations": len(report.get("violations") or []),
        "missingRequired": sum(len(item.get("missing") or []) for item in report.get("missingRequired") or []),
        "warnings": report.get("warnings") or [],
    }
    if note:
        entry["note"] = note
    return entry


def run_suite(fixture: dict) -> dict:
    results = []
    errors = []
    with tempfile.TemporaryDirectory(prefix="stylekit-eval-regression-") as tmp:
        spec_paths = write_specs(fixture["specs"], Path(tmp))
        for case in fixture["cases"]:
            case_id = case.get("id", "<unnamed>")
            try:
                slug = case["slug"]
                expected = case["expectedStatus"]
                if expected not in STATUS_ORDER:
                    raise ValueError(f"{case_id}: unsupported expectedStatus {expected!r}")
                if slug not in spec_paths:
                    raise ValueError(f"{case_id}: unknown slug {slug!r}")
                report, exit_code = lint_case(
                    spec_paths[slug],
                    slug,
                    case["code"],
                    case.get("component"),
                    bool(case.get("strict", False)),
                )
                results.append(result_entry("case", case_id, expected, report["status"], exit_code, report, case.get("note")))
            except Exception as error:  # noqa: BLE001 - report fixture/runtime failures as exit 2
                errors.append(f"{case_id}: {error}")
        benchmark_results = []
        for case in fixture.get("benchmarkCases", []):
            case_id = case.get("id", "<unnamed>")
            try:
                slug = case["slug"]
                component = case["component"]
                if slug not in spec_paths:
                    raise ValueError(f"{case_id}: unknown slug {slug!r}")
                spec = fixture["specs"][slug]
                template = ((spec.get("components") or {}).get(component) or {}).get("code")
                if not isinstance(template, str) or not template.strip():
                    raise ValueError(f"{case_id}: fixture template is missing for {component}")
                baseline_report, baseline_exit = lint_case(spec_paths[slug], slug, case["baselineCode"], component, True)
                template_report, template_exit = lint_case(spec_paths[slug], slug, template, component, True)
                benchmark_results.append(result_entry("benchmark-baseline", case_id, case["baselineStatus"], baseline_report["status"], baseline_exit, baseline_report))
                benchmark_results.append(result_entry("benchmark-template", case_id, case["templateStatus"], template_report["status"], template_exit, template_report))
            except Exception as error:  # noqa: BLE001 - report fixture/runtime failures as exit 2
                errors.append(f"{case_id}: {error}")

    all_results = results + benchmark_results
    return {
        "schemaVersion": "stylekit-eval-regression-result-v1",
        "mode": "offline-fixture",
        "provenance": fixture.get("provenance"),
        "results": all_results,
        "summary": {
            "total": len(all_results),
            "matched": sum(1 for item in all_results if item["matched"]),
            "mismatched": sum(1 for item in all_results if not item["matched"]),
            "errors": len(errors),
        },
        "errors": errors,
        "manualBoundaries": fixture.get("manualBoundaries", []),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fixture", type=Path, default=DEFAULT_FIXTURE)
    parser.add_argument("--json", action="store_true", help="Print the full result document as JSON")
    args = parser.parse_args()
    try:
        fixture = load_fixture(args.fixture)
        result = run_suite(fixture)
    except Exception as error:  # noqa: BLE001 - fail closed with exit 2
        if args.json:
            print(json.dumps({"error": str(error)}, ensure_ascii=False))
        else:
            print(f"error: {error}", file=sys.stderr)
        return 2

    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print("mode: offline-fixture (synthetic evaluator regression; no model calls or network)")
        for item in result["results"]:
            mark = "PASS" if item["matched"] else "FAIL"
            print(f"{mark}  {item['kind']:<17} {item['id']:<46} expected={item['expected']:<12} actual={item['actual']:<12}")
            if item.get("note"):
                print(f"      note: {item['note']}")
        for boundary in result["manualBoundaries"]:
            print(f"manual check still required: {boundary}")
        summary = result["summary"]
        print(f"matched {summary['matched']}/{summary['total']} (mismatched {summary['mismatched']}, errors {summary['errors']})")
        if result["errors"]:
            for error in result["errors"]:
                print(f"error: {error}", file=sys.stderr)

    if result["errors"]:
        return 2
    if result["summary"]["mismatched"]:
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
