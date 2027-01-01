import { describe, expect, it } from "vitest";
import {
  generateDashboardChartsHtml,
  generateDashboardTableHtml,
} from "@/lib/generator/templates/dashboard";

describe("dashboard template rendering", () => {
  it("renders chart content based on provided series", () => {
    const html = generateDashboardChartsHtml({
      chartTitle: "Pipeline Health",
      chartType: "line",
      chartSummary: "Quarterly trend and target comparison.",
      chartLabels: "Q1, Q2, Q3, Q4",
      primarySeriesLabel: "Actual",
      primarySeriesValues: "32, 48, 61, 77",
      secondarySeriesLabel: "Plan",
      secondarySeriesValues: "28, 44, 58, 70",
    });

    expect(html).toContain("Pipeline Health");
    expect(html).toContain("Quarterly trend and target comparison.");
    expect(html).toContain("Trend analysis");
    expect(html).toContain("polyline");
    expect(html).toContain("Actual");
    expect(html).toContain("Plan");
  });

  it("escapes both series labels in bar aria-label attributes", () => {
    const html = generateDashboardChartsHtml({
      chartType: "bar",
      chartLabels: "Q1, Q2",
      primarySeriesLabel: 'Actual " onmouseover="alert(1) & <growth> \'now\'',
      primarySeriesValues: "10, 20",
      secondarySeriesLabel: 'Target " autofocus onfocus="alert(2) & <plan> \'then\'',
      secondarySeriesValues: "30, 40",
    });
    const bars = html.match(/<span class="dashboard-chart-bar [^>]+>/g) ?? [];
    expect(bars).toHaveLength(4);
    expect(bars.join("\n")).toContain('aria-label="Actual &quot; onmouseover=&quot;alert(1) &amp; &lt;growth&gt; &#39;now&#39; 10"');
    expect(bars.join("\n")).toContain('aria-label="Target &quot; autofocus onfocus=&quot;alert(2) &amp; &lt;plan&gt; &#39;then&#39; 30"');
    expect(bars.join("\n")).not.toMatch(/"\s+(?:onmouseover|onfocus|autofocus)/);
  });

  it("escapes the line chart title in its aria-label attribute", () => {
    const html = generateDashboardChartsHtml({ chartType: "line", chartTitle: 'Trend " onload="alert(1)' });
    const svg = html.match(/<svg[^>]+>/)?.[0];
    expect(svg).toContain('aria-label="Trend &quot; onload=&quot;alert(1)"');
    expect(svg).not.toContain('" onload="');
  });

  it.each(["bar", "line", "pie"])("treats %s chart copy and labels as plain text", (chartType) => {
    const html = generateDashboardChartsHtml({
      chartType,
      chartTitle: "<b>Trend</b>",
      chartSummary: "R&D <goal>",
      chartLabels: "<em>April</em>, May",
      primarySeriesLabel: "Net <sales>",
    });
    expect(html).toContain("&lt;b&gt;Trend&lt;/b&gt;");
    expect(html).toContain("R&amp;D &lt;goal&gt;");
    expect(html).toContain("&lt;em&gt;April&lt;/em&gt;");
    expect(html).toContain("Net &lt;sales&gt;");
    expect(html).not.toContain("&amp;lt;");
  });

  it("supports pie chart rendering", () => {
    const html = generateDashboardChartsHtml({
      chartType: "pie",
      chartLabels: "Enterprise, Mid-Market, SMB",
      primarySeriesValues: "55, 28, 17",
    });

    expect(html).toContain("dashboard-pie-layout");
    expect(html).toContain("conic-gradient(");
    expect(html).toContain("Segment distribution");
  });

  it("clamps table rows and applies status badges by semantic columns", () => {
    const html = generateDashboardTableHtml({
      tableTitle: "Deal Pipeline",
      columns: "ID, Customer, Amount, Status, Updated",
      rowCount: "27",
    });

    const rowMatches = html.match(/<tr class=\"dashboard-table-row/g) ?? [];
    expect(rowMatches).toHaveLength(20);
    expect(html).toContain("Deal Pipeline");
    expect(html).toContain("dashboard-table-action");
    expect(html).toContain("dashboard-status--completed");
    expect(html).toContain("dashboard-status--pending");
    expect(html).toContain("dashboard-status--critical");
  });
});
