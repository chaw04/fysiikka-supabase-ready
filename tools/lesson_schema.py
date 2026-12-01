"""Bilingual lessons, formula cards and worked examples for the revision site."""

def bi(fi, en):
    return {'fi': fi, 'en': en}


def ref(document, pages):
    return {'document': document, 'pages': pages}


def section(title, body):
    return {'title': bi(*title), 'body': bi(*body)}


def make_card(prefix, key, title, tex, source, condition, symbols):
    return dict(id=prefix+'-'+key, title=bi(*title), tex=tex, **ref(*source),
                conditions=bi(*condition), symbols=[
                    dict(symbol=s, meaning=bi(fi, en), unit=u) for s, fi, en, u in symbols])


def example(title, prompt, reasoning, calculation, answer):
    return dict(title=bi(*title), prompt=bi(*prompt),
                steps=[{'text': bi(*reasoning)}, {'text': bi(*calculation)}], answer=bi(*answer))


def make_lesson(prefix, key, group, title, summary, sources, paragraphs, terms, mistake, cards, worked, question, answer):
    return dict(id=prefix+'-'+key, group=group, title=bi(*title), summary=bi(*summary), minutes=6,
                readingReference=ref(*sources[0]), explanationSources=[ref(*r) for r in sources],
                sections=[section(*p) for p in paragraphs], concepts=[section(*c) for c in terms],
                warning=bi(*mistake), formulaCards=cards, example=worked,
                questions=[dict(id=prefix+'-'+key+'-explain', kind='written', prompt=bi(*question),
                                solution=bi(*answer), rubric=[])], figureIds=[])
