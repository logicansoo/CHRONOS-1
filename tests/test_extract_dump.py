import bz2
import gzip
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def claim(value):
    return {"rank": "normal", "mainsnak": {"snaktype": "value", "datavalue": {"value": value}}}

def time(year):
    return claim({"time": f"+{year:04d}-01-01T00:00:00Z", "precision": 9})

def entity(qid, year):
    return {"id": qid, "labels": {"en": {"value": "Synthetic fixture"}},
            "claims": {"P31": [claim({"id": "Q5"})], "P569": [time(year)]}}

class ExtractorTests(unittest.TestCase):
    def test_plain_and_compressed_reproducibility(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            records = [entity("Q1", 1900), entity("Q2", 1800), entity("Q3", 1900)]
            records[2]["claims"]["P569"].append(time(1901))
            raw = "[\n" + ",\n".join(json.dumps(r) for r in records) + "\n]\n"
            payloads = {"fixture.json": raw.encode(), "fixture.json.gz": gzip.compress(raw.encode()), "fixture.json.bz2": bz2.compress(raw.encode())}
            snapshots = []
            for name, payload in payloads.items():
                inp, out = root / name, root / (name + ".out.json")
                inp.write_bytes(payload)
                subprocess.run([sys.executable, str(ROOT / "tools/extract_dump.py"), str(inp), str(out), "--since", "1900", "--until", "1900", "--limit", "10"], check=True, capture_output=True)
                result = json.loads(out.read_text(encoding="utf-8"))
                self.assertEqual([r["id"] for r in result["records"]], ["Q1"])
                self.assertEqual(result["records"][0]["end"], 1900)
                snapshots.append(result)
            self.assertEqual(snapshots[0], snapshots[1])
            self.assertEqual(snapshots[1], snapshots[2])

    def test_invalid_limit_is_rejected(self):
        with tempfile.TemporaryDirectory() as directory:
            p = Path(directory)
            proc = subprocess.run([sys.executable, str(ROOT / "tools/extract_dump.py"), str(p/"input.json"), str(p/"out.json"), "--limit", "0"], capture_output=True)
            self.assertNotEqual(proc.returncode, 0)
            self.assertFalse((p/"out.json").exists())

if __name__ == "__main__":
    unittest.main()
