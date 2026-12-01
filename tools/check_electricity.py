"""Verify the links from each bilingual lesson to its sources, visuals and practice."""
import json
from pathlib import Path
import xml.etree.ElementTree as ET

DIST = Path(__file__).resolve().parents[1] / 'dist'


def data(filename):
    return json.loads((DIST / filename).read_text(encoding='utf-8'))


def bilingual(value):
    for lang in ('fi', 'en'):
        assert isinstance(value[lang], str) and value[lang].strip(), value


def check_diagrams(course):
    illustrations = {figure['id']: figure for figure in course['figures']}
    referenced = [key for lesson in course['lessons'] for key in lesson['figureIds']]
    assert set(illustrations) == set(referenced)
    for figure in illustrations.values():
        bilingual(figure['title'])
        bilingual(figure['caption'])
        for key in ['image', 'imageEn']:
            if key in figure:
                svg = ET.parse(DIST / figure[key]).getroot()
                assert svg.tag.endswith('}svg') and 'viewBox' in svg.attrib
        assert figure['source']['pages']
        if 'check' in figure:
            for key in ['alt', 'check', 'answer']:
                bilingual(figure[key])


course = data('fy6.json')
tasks = {task['id']: task for task in data('exams.json')['tasks']}
lessons = course['lessons']
assert len(lessons) == len({s['id'] for s in lessons}) == 16
assert {s['group'] for s in lessons} == set(range(len(course['groups'])))
check_diagrams(course)
question_ids = []
for lesson in lessons:
    assert lesson['id'].startswith('fy6-') and lesson['sections'] and lesson['concepts']
    assert lesson['example']['steps'] and lesson['questions'] and lesson['pastPaperIds']
    for ref in lesson['pastPaperIds']:
        task_id, _, label = ref.partition('/')
        task = tasks[task_id]
        if label:
            option = next(m for m in task['mcq'] if m['label'] == label)
            assert option['book'] == 6
        else:
            assert 6 in task['books']
    for key in ('title','summary','warning'):
        bilingual(lesson[key])
    for item in lesson['sections'] + lesson['concepts']:
        bilingual(item['title'])
        bilingual(item['body'])
    assert {r['document'] for r in lesson['explanationSources']} == set(course['sourceFiles'])
    for card in lesson['formulaCards']:
        assert card['document'] == 'fy6 kooste.pdf' and card['pages'] and card['tex']
        bilingual(card['conditions'])
        assert card['symbols']
        for symbol in card['symbols']:
            bilingual(symbol['meaning'])
            assert symbol['unit']
    for key in ('title','prompt','answer'):
        bilingual(lesson['example'][key])
    for step in lesson['example']['steps']:
        bilingual(step['text'])
    for q in lesson['questions']:
        question_ids.append(q['id'])
        for key in ('prompt','solution'):
            bilingual(q[key])
        for point in q['rubric']:
            bilingual(point)
    assert lesson['figureIds'] or lesson.get('dataStudy')
    if table := lesson.get('dataStudy'):
        for key in ('title','caption','check','answer'):
            bilingual(table[key])
        for heading in table['headers']:
            bilingual(heading)
        for row in table['rows']:
            assert len(row) == len(table['headers'])
            for cell in row:
                bilingual(cell)
assert len(question_ids) == len(set(question_ids))
springs = data('fy5.json')
check_diagrams(springs)
for topic in [s for s in springs['lessons'] if s['id'] in ('fy5-spring', 'fy5-oscillation-energy')]:
    assert len(topic['figureIds']) >= 2 and any(r['document'] == 'jousi.pdf' for r in topic['explanationSources'])
print(f"PASS: {len(lessons)} electricity lessons, {len(question_ids)} distinct questions, sources, figures, tables, specific exam links and spring visual additions.")
