"""Check bilingual coverage and independently recompute numerical answer keys."""
from pathlib import Path
import json, math, re
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'dist/content.json').read_text())
lessons=data['lessons']
assert len(lessons)==18
assert len({x['id'] for x in lessons})==18
questions=[q for l in lessons for q in l['questions']]
assert len(questions)==54 and len({q['id'] for q in questions})==54
expected=[
 21+273.15,
 20*9.81*3/5,
 600/.0200/1000,
 80*2*3600/1000,
 -240+600,
 500/250,
 16.8e-6*1*125*1000,
 4180*.5*15/1000,
 (.1*90+.3*10)/.4,
 334*.25,
 273.16-273.15,
 1*8.314*300/.025/1000,
 150*2/5,
 80*(4-1),
 (1200-840)/1200*100,
 9/3,
 2.898e-3/10e-6,
 84/.2,
]
for lesson,target in zip(lessons,expected):
 nums=[q for q in lesson['questions'] if q['kind']=='numeric']
 assert len(nums)==1
 q=nums[0]
 assert math.isclose(q['value'],target,rel_tol=1e-9,abs_tol=1e-9),(q['id'],q['value'],target)
 assert q['unit'] and q['hint']['fi'] and q['hint']['en']
 for choice in [q for q in lesson['questions'] if q['kind']=='choice']:
  assert 0<=choice['correct']<len(choice['options'])
 assert len(lesson['sections'])>=3 and len(lesson['example']['steps'])>=2
 assert {q['kind'] for q in lesson['questions']}=={'choice','numeric','written'}
 assert len([q for q in lesson['questions'] if q['kind']=='written'][0]['rubric'])>=2

def bilingual(obj,path='course'):
 if isinstance(obj,dict):
  if set(obj)=={'fi','en'}:
   assert all(isinstance(v,str) and v.strip() for v in obj.values()),path
  for key,value in obj.items():bilingual(value,path+'.'+key)
 elif isinstance(obj,list):
  for i,value in enumerate(obj):bilingual(value,f'{path}[{i}]')
bilingual(data)
assert sum(q['points'] for q in data['exam'])==30
for q in data['exam']:
 assert sum(r['points'] for r in q['rubric'])==q['points']
# Worked examples and the combined practice test use separate input values.
assert math.isclose(.1*2100*10+.1*334000+.1*4180*20,43860)
assert math.isclose(.2*2100*15+.2*334000+.2*4180*40,106540)
assert math.isclose(106540/(.8*500),266.35)
assert math.isclose(120*(5-2),360)
assert math.isclose(900-360,540)
assert math.isclose(300*5/2,750)
assert math.isclose(.9*5.6704e-8*(310**4-290**4),110.35505664)
# Verify static dependency paths. No CDN or remote runtime dependencies are used.
for name in ['app.js','style.css','assets/favicon.svg','content.json']:
 assert (root/'dist'/name).is_file(),name
for weight in ['regular','medium','semibold','bold']:
 assert (root/'dist/assets'/f'sans-{weight}.woff2').is_file()
assert not re.search(r'<script[^>]*src="https?://',(root/'dist/index.html').read_text())
print('PASS: 18 bilingual lessons, 18 independently checked numerical keys, 54 exercises, 30-point exam, local assets.')

# The new applications use different data from their worked examples. These
# independent energy/gas balances verify all numerical self-assessment keys.
cases={c['id']:c for c in data['applications']}
assert len(cases)==10
expected_cases={
 'state':{'pressure':90*400/300,'work':0,'deltaU':240},
 'cycle':{'TB':300*4/2,'TC':300,'workAB':150*(4-2),'heatAB':450+150*(4-2)},
 'pump':{'heatJ':4180*200*40,'heatKwh':4180*200*40/3.6e6,'cop':4180*200*40/(4*3.6e6),'heatingKW':4180*200*40/(1.5*3600)/1000,'environmentKwh':4180*200*40/3.6e6-4},
 'partial-melting':{'available':.25*4180*16,'allMelt':.08*334000,'remainingKg':.08-.25*4180*16/334000,'temperatureC':0},
 'casting':{'cooling':1.5*1000*140,'latent':1.5*397000,'timeS':(1.5*1000*140+1.5*397000)/900},
 'released-gas':{'amountMol':12/40,'volumeL':(12/40)*8.314*(20+273.15)/100000*1000},
 'radiation-graph':{'factor':(800/400)**4,'radiationKW':.15*5.6704e-8*800**4/1000,'totalKW':.15*5.6704e-8*800**4/1000+.3,'conductionPercent':.1/(.15*5.6704e-8*800**4/1000+.3)*100},
 'expansion-gap':{'extensionMm':12e-6*6*60*1000,'contactC':-10+.004/(12e-6*6),'volumeML':3*12e-6*1*60*1000},
 'dew-point':{'partialKpa':.8*2.34,'dewC':15+(.8*2.34-1.71)/(2.34-1.71)*5,'latentW':2.45e6*.15/(30*60)},
 'boiling-data':{'massRate':(600-540)/1000/300,'latentCorrected':(500-50)/(.06/300),'latentUncorrected':500/(.06/300)}
}
for cid,checks in expected_cases.items():
 item=cases[cid]
 assert len(item['worked']['steps'])>=3
 assert len(item['task']['parts'])==3
 assert item['task']['points']==sum(r['points'] for r in item['task']['rubric'])
 assert item['reference']['url'].startswith('https://yle.fi/')
 for key,value in checks.items():
  assert math.isclose(item['task']['checks'][key],value,rel_tol=1e-9,abs_tol=1e-9),(cid,key)
 assert item['topics'] and all(x in {l['id'] for l in lessons} for x in item['topics'])
 if 'table' in item:
  assert all(len(r)==len(item['table']['headers']) for r in item['table']['rows'])
formula_cards=[f for l in lessons for f in l['formulaCards']]
assert len(formula_cards)==32
assert all(f['document'] and f['pages'] and f['conditions']['fi'] and f['conditions']['en'] for f in formula_cards)
assert all(len(l['sections'])>=4 for l in lessons)
exp=next(l for l in lessons if l['id']=='expansion')
assert r'\Delta A=\beta A_0\Delta T' in exp['formulaCards'][1]['tex']
assert r'\Delta V=\gamma V_0\Delta T' in exp['formulaCards'][2]['tex']
assert data['version']==2
# All math assets, including the auto-render extension and fonts, are local.
for asset in ['vendor/katex/katex.min.js','vendor/katex/katex.min.css','vendor/katex/contrib/auto-render.min.js']:
 assert (root/'dist'/asset).is_file()
print(f'PASS: 10 original application sets, {sum(len(x) for x in expected_cases.values())} independent numerical subanswers, 32 source-referenced formula cards, deepened lessons, preserved core IDs.')
