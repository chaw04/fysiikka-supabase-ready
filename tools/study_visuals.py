"""Attach authored, source-referenced diagrams to their respective lessons."""
import json


def load_figures(course, path, directory, document):
    lessons = {item['id']: item for item in course['lessons']}
    for figure in json.loads(path.read_text(encoding='utf-8')):
        lesson = lessons[figure.pop('lesson')]
        figure['image'] = f"assets/{directory}/{figure.pop('asset')}"
        if 'assetEn' in figure:
            figure['imageEn'] = f"assets/{directory}/{figure.pop('assetEn')}"
        pages = figure.pop('pages', lesson['readingReference']['pages'])
        figure['source'] = {'document': document, 'pages': pages}
        lesson['figureIds'].append(figure['id'])
        course['figures'].append(figure)
