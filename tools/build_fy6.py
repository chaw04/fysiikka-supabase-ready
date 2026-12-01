"""Assemble the bilingual electricity course and its links to past-paper practice."""
import json
from pathlib import Path

import fy6_field
import fy6_circuits
import fy6_power
import fy6_components
from fy6_schema import BOOK, REF, bi
from study_visuals import load_figures

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'tools/data/fy6'

# A fourth segment in a link identifies the exact choice item in a mixed paper.
PRACTICE = {
    'charge': ['2022-s-5', '2020-s-3', '2021-s-4'],
    'field': ['2024-s-6', '2024-k-6', '2025-k-1/1.9'],
    'potential': ['2024-k-6', '2023-s-4', '2026-s-6'],
    'materials': ['2021-s-4', '2022-s-1/1.7', '2022-s-5'],
    'current': ['2025-k-6', '2025-k-2', '2024-s-1/1.5'],
    'kirchhoff': ['2021-k-4', '2023-s-4', '2026-k-1/1.12'],
    'resistance': ['2025-k-1/1.6', '2022-k-4', '2020-k-5'],
    'resistivity': ['2023-s-1/1.4', '2025-s-11'],
    'power': ['2025-k-3', '2024-k-9', '2023-s-11'],
    'networks': ['2023-s-4', '2021-k-4', '2020-k-5'],
    'sources': ['2022-k-1/1.4', '2024-s-1/1.6'],
    'capacitance': ['2025-s-6', '2023-k-4'],
    'discharge': ['2023-k-4'],
    'batteries': ['2025-k-2', '2023-s-11', '2023-s-1/1.9'],
    'diode': ['2022-s-9', '2026-k-6', '2025-k-1/1.7'],
    'safety': ['2025-s-10', '2026-s-1/1.7'],
}


def read(name):
    return json.loads((DATA/name).read_text(encoding='utf-8'))


def build():
    lessons = [*fy6_field.LESSONS, *fy6_circuits.LESSONS, *fy6_power.LESSONS,
               *fy6_components.LESSONS]
    course = dict(courseNumber=6, sampleTopic='fy6-sources', lessons=lessons, figures=[],
                  applications=[], sourceFiles=[REF, BOOK], groups=[
                      bi('Varaus ja sähkökenttä', 'Charge and electric fields'),
                      bi('Virta, jännite ja mittaaminen', 'Current, voltage and measurement'),
                      bi('Sähköteho, kytkennät ja lähteet', 'Power, networks and sources'),
                      bi('Energiavarastot, diodit ja suojaus', 'Energy storage, diodes and protection')])
    by_id = {s['id']: s for s in lessons}
    for s in lessons:
        s['pastPaperIds'] = PRACTICE[s['id'].removeprefix('fy6-')]
    load_figures(course, DATA/'figures.json', 'fy6', REF)
    for table in read('tables.json'):
        topic = by_id[table.pop('lesson')]
        table['source'] = dict(document=REF, pages=table.pop('pages'))
        topic['dataStudy'] = table
    for problem in read('investigations.json'):
        topic = by_id[problem.pop('lesson')]
        topic['questions'].append(problem)
    (ROOT/'dist/fy6.json').write_text(json.dumps(course, ensure_ascii=False, indent=2),
                                     encoding='utf-8')


if __name__ == '__main__':
    build()
