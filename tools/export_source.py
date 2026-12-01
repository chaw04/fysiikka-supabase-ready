"""Export one committed website revision for a user's own Git repository."""
import io
import subprocess
import sys
import tarfile
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
destination = Path(sys.argv[1]).resolve()
revision = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=root, text=True).strip()
archive = subprocess.check_output(['git', 'archive', '--format=tar', revision], cwd=root)
destination.parent.mkdir(parents=True, exist_ok=True)
prefix = 'fysiikka-website/'
count = 0
with tarfile.open(fileobj=io.BytesIO(archive)) as source, zipfile.ZipFile(destination, 'w', zipfile.ZIP_DEFLATED) as output:
    for entry in source:
        if not entry.isfile() or entry.name.startswith('.openai/') or entry.name == 'SOURCE-VERSION.txt':
            continue
        if any(part in {'.git', 'node_modules', '__pycache__'} for part in Path(entry.name).parts):
            raise ValueError('Unexpected repository metadata or dependencies in source export')
        output.writestr(prefix + entry.name, source.extractfile(entry).read())
        count += 1
    output.writestr(prefix + 'SOURCE-VERSION.txt', f'Source revision: {revision}\nMain website entry: dist/index.html\n')
with zipfile.ZipFile(destination) as result:
    assert result.testzip() is None
    assert prefix + 'dist/index.html' in result.namelist()
    assert prefix + 'dist/site.js' in result.namelist()
print(f'Exported {count} source files from {revision}.')
print(destination)
