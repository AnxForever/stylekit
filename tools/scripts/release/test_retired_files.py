import hashlib
from pathlib import Path
import tempfile
import unittest

from retired_files import is_retired, retire_file


class RetiredFilesTests(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name).resolve()
        self.target = self.root / 'public/styles/retired.svg'
        self.target.parent.mkdir(parents=True)
        self.target.write_bytes(b'original')
        self.item = dict(path='public/styles/retired.svg', status='D',
                         beforeSha256=hashlib.sha256(b'original').hexdigest(), afterSha256=None)

    def test_removes_only_the_reviewed_file(self):
        other = self.target.with_name('other.svg')
        other.write_bytes(b'other')
        retire_file(self.root, self.item)
        self.assertFalse(self.target.exists())
        self.assertEqual(other.read_bytes(), b'other')

    def test_requires_an_explicit_safe_path_with_a_preimage(self):
        for fields in (dict(status='M'), dict(path='public/../.env.production'),
                       dict(path='/etc/nginx/config'), dict(path='other/file'),
                       dict(beforeSha256=None), dict(afterSha256='unexpected')):
            with self.assertRaises(ValueError):
                retire_file(self.root, dict(self.item, **fields))
        self.assertFalse(is_retired({'path': self.item['path']}))
        self.assertTrue(self.target.exists())

    def test_rejects_a_concurrent_change(self):
        self.target.write_bytes(b'new')
        with self.assertRaises(ValueError):
            retire_file(self.root, self.item)
        self.assertEqual(self.target.read_bytes(), b'new')
