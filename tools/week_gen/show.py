import importlib, sys, json
sys.stdout.reconfigure(encoding='utf-8')
m = importlib.import_module(sys.argv[1]); qs = m.QUESTIONS
for i in [int(x) for x in sys.argv[2:]]:
    q = qs[i]
    print(f"--- #{i} [{q['type']}] {q['concept']} 난이도{q['_diff']}")
    print('Q:', q['prompt'])
    if q.get('code'): print(q['code'])
    if 'choices' in q:
        for k, c in enumerate(q['choices']): print(f"  {'*' if k==q['answer'] else ' '}{k+1}) " + c.replace('\n', ' / '))
    elif q['type'] == 'order': print('  정답순서:', ' ⏎ '.join(q['lines']))
    else: print('  정답:', q['answer'])
    print('  해설:', q['explanation'])
