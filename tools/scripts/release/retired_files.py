"""Validate explicitly retired files before staging, canary and activation."""

import hashlib
from pathlib import PurePosixPath
import re


def is_retired(item):
    if item.get('status') != 'D':
        return False
    path = PurePosixPath(item['path'])
    if (path.is_absolute() or '..' in path.parts or len(path.parts) < 2
            or path.parts[0] not in ('app', 'components', 'lib', 'public')
            or str(path) != item['path'] or any(p.startswith('.') for p in path.parts)
            or not re.fullmatch('[a-f0-9]{64}', item.get('beforeSha256') or '')
            or 'afterSha256' not in item or item['afterSha256'] is not None):
        raise ValueError('Invalid file retirement: ' + item['path'])
    return True


def retire_file(root, item):
    if not is_retired(item):
        raise ValueError('Expected an explicit deletion')
    target = root / item['path']
    if target.resolve() != target or not target.is_file():
        raise ValueError('Missing or unsafe file: ' + item['path'])
    if hashlib.sha256(target.read_bytes()).hexdigest() != item['beforeSha256']:
        raise ValueError('Retired file changed: ' + item['path'])
    target.unlink()
