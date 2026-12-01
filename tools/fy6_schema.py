"""FY6 source names and constructors used by its four study units."""
from functools import partial

from lesson_schema import bi, example, make_card, make_lesson

REF = 'fy6 kooste.pdf'
BOOK = 'FY6 OPPIKIRJATEKSTI 2021.pdf'
card = partial(make_card, 'fy6')
lesson = partial(make_lesson, 'fy6')
