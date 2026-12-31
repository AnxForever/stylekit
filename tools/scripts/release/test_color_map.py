import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import call, patch

from color_map import restore_color_map, sync_color_map, validate_map


class ColorMapTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        # Exercise the actual generator without a web server or production data.
        cls.current = subprocess.check_output([
            'node', '--input-type=module', '-e', """
            const urls = Array.from({ length: 401 }, (_, i) =>
              '<loc>https://www.stylekit.top/en/colors/' + i.toString(16).padStart(6, '0') + '</loc>');
            globalThis.fetch = async () => new Response(urls.join(''));
            await import('./generate-nginx-color-allow-map.mjs');
            """,
        ], cwd=str(Path(__file__).resolve().parent.parent))
        cls.previous = b''.join(line for line in cls.current.splitlines(True) if b'/000190 ' not in line)

    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        root = Path(directory.name)
        self.target = root / 'colors.conf'
        self.target.write_bytes(self.previous)
        self.backup = root / 'backup'
        self.backup.mkdir()

    def test_invalid_map_is_rejected(self):
        for bad in (self.current.replace(b'default 1;', b'default 0;'),
                    self.current.replace(b'/zh/colors/000190', b'/zh/colors/000000'),
                    self.current.replace(b'}\n', b'    include other.conf;\n}\n'),
                    self.current[:200]):
            with self.assertRaises(ValueError):
                validate_map(self.previous, bad)

    @patch('color_map.subprocess.run')
    @patch('color_map.subprocess.check_output')
    def test_update_then_noop_and_rollback(self, generate, run):
        generate.return_value = self.current
        self.assertEqual(sync_color_map(self.backup, self.target), {'colors': 401, 'reloaded': True})
        self.assertEqual(self.target.read_bytes(), self.current)
        self.assertFalse(sync_color_map(self.backup, self.target)['reloaded'])
        self.assertEqual(run.call_args_list, [
            call(['nginx', '-t'], check=True, timeout=15),
            call(['systemctl', 'reload', 'nginx'], check=True, timeout=30),
        ])
        restore_color_map(self.backup, self.target)
        self.assertEqual(self.target.read_bytes(), self.previous)
        self.assertEqual(run.call_count, 4)

    @patch('color_map.subprocess.run')
    @patch('color_map.subprocess.check_output')
    def test_failed_config_test_can_restore_without_reloading_bad_config(self, generate, run):
        generate.return_value = self.current
        run.side_effect = [subprocess.CalledProcessError(1, 'nginx'), None, None]
        with self.assertRaises(subprocess.CalledProcessError):
            sync_color_map(self.backup, self.target)
        self.assertEqual(run.call_count, 1)
        restore_color_map(self.backup, self.target)
        self.assertEqual(self.target.read_bytes(), self.previous)
        self.assertEqual(run.call_count, 3)
