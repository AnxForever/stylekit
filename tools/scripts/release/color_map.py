"""Keep the installed StyleKit Nginx map in sync with the running build."""

import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile


MAP = Path('/etc/nginx/conf.d/stylekit-color-allow.map.conf')
GENERATOR = Path('/www/stylekit/tools/scripts/generate-nginx-color-allow-map.mjs')


def validate_map(previous, candidate):
    # The generator runs unprivileged. Only exact color entries may change in
    # the root-owned include, never the default or the two rejection rules.
    old = previous.splitlines(keepends=True)
    new = candidate.splitlines(keepends=True)
    if old[:4] != new[:4] or new[-1:] != [b'}\n']:
        raise ValueError('Unexpected Nginx color map header or footer')
    entries = new[4:-1]
    slugs = re.findall(rb'^    /en/colors/([0-9a-f]{6}) 1;\n', b''.join(entries), re.M)
    expected = [b'    ' + prefix + slug + b' 1;\n'
                for slug in slugs for prefix in (b'/en/colors/', b'/zh/colors/', b'/colors/')]
    if len(slugs) < 400 or slugs != sorted(set(slugs)) or entries != expected:
        raise ValueError('Incomplete or invalid Nginx color map')
    return len(slugs)


def replace_map(target, content, mode_from):
    # Nginx loads *.conf only. Rename on the same filesystem so a concurrent
    # config test can never see half a map.
    output = tempfile.NamedTemporaryFile(dir=str(target.parent), delete=False)
    temp = Path(output.name)
    try:
        with output:
            output.write(content)
        shutil.copymode(mode_from, temp)
        os.replace(temp, target)
    finally:
        if temp.exists():
            temp.unlink()


def reload_nginx():
    subprocess.run(['nginx', '-t'], check=True, timeout=15)
    subprocess.run(['systemctl', 'reload', 'nginx'], check=True, timeout=30)


def sync_color_map(backup, target=MAP):
    if target.is_symlink() or not target.is_file():
        raise RuntimeError('Missing or unsafe StyleKit Nginx color map')
    previous = target.read_bytes()
    candidate = subprocess.check_output(
        ['runuser', '-u', 'www', '--', '/usr/bin/node', str(GENERATOR)],
        env={'PATH': '/usr/sbin:/usr/bin:/sbin:/bin',
             'STYLEKIT_SITEMAP_URL': 'http://127.0.0.1:13000/sitemap.xml'},
        timeout=30,
    )
    count = validate_map(previous, candidate)
    if candidate == previous:
        return {'colors': count, 'reloaded': False}
    if target.read_bytes() != previous:
        raise RuntimeError('Nginx color map changed during activation')
    replace_map(backup / target.name, previous, target)
    replace_map(target, candidate, target)
    reload_nginx()
    return {'colors': count, 'reloaded': True}


def restore_color_map(backup, target=MAP):
    saved = backup / target.name
    if saved.exists():
        replace_map(target, saved.read_bytes(), saved)
        reload_nginx()
