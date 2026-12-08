"""Écrit un fichier de quiz TypeScript à partir de questions décrites en Python.

Écrire les questions en données puis les sérialiser évite les erreurs
d'échappement (apostrophes des translittérations).

Usage, dans un fichier de données :

    from quiz_gen import Q, write
    QS = [
        Q('siyam-q001', 'easy', 'lesson-001', ['siyam'],
          q=('Question fr', 'سؤال', 'Question en'),
          opts=[('a fr', 'a ar', 'a en'), ...],     # boolean : opts=None
          ans=2,                                    # boolean : True/False
          exp=('Explication fr', 'شرح', 'Explanation en')),
    ]
    write('src/lib/data/quizzes/siyam/quiz-ramadan.ts', header, QS, meta)

Les points suivent la difficulté (easy 10, medium 15, hard 20).
"""
import json

POINTS = {'easy': 10, 'medium': 15, 'hard': 20}


def Q(id, difficulty, lesson, tags, q, ans, exp, opts=None, type=None, course=None, points=None):
    if type is None:
        type = 'boolean' if isinstance(ans, bool) else 'single'
    return dict(id=id, type=type, difficulty=difficulty, lesson=lesson, tags=tags,
                q=q, opts=opts, ans=ans, exp=exp, course=course,
                points=points if points is not None else POINTS[difficulty])


def s(x):
    """Chaîne TS entre apostrophes."""
    return "'" + x.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"


def loc(t, ind):
    fr, ar, en = t
    p = ' ' * ind
    return f"{{\n{p}  fr: {s(fr)},\n{p}  ar: {s(ar)},\n{p}  en: {s(en)},\n{p}}}"


def question(qq, course_slug):
    out = ['  {',
           f"    id: {s(qq['id'])},",
           f"    type: {s(qq['type'])},",
           f"    difficulty: {s(qq['difficulty'])},",
           f"    question: {loc(qq['q'], 4)},"]
    if qq['type'] == 'boolean':
        out.append('    options: [')
        out.append("      { id: 'a', text: { fr: 'Vrai', ar: 'صحيح', en: 'True' } },")
        out.append("      { id: 'b', text: { fr: 'Faux', ar: 'خطأ', en: 'False' } },")
        out.append('    ],')
        out.append(f"    correctAnswer: {'true' if qq['ans'] else 'false'},")
    else:
        out.append('    options: [')
        for i, o in enumerate(qq['opts']):
            fr, ar, en = o
            out.append(f"      {{ id: {s('abcdefgh'[i])}, text: {{ fr: {s(fr)}, ar: {s(ar)}, en: {s(en)} }} }},")
        out.append('    ],')
        out.append(f"    correctAnswer: {json.dumps(qq['ans'])},")
    out.append(f"    explanation: {loc(qq['exp'], 4)},")
    out.append('    reference: {')
    out.append(f"      courseSlug: {s(qq['course'] or course_slug)},")
    out.append(f"      lessonId: {s(qq['lesson'])},")
    out.append('    },')
    out.append(f"    points: {qq['points']},")
    out.append('    tags: [' + ', '.join(s(t) for t in qq['tags']) + '],')
    out.append('  },')
    return '\n'.join(out)


def write(path, header, qs, meta):
    """meta : export, id, courseSlug, title, description, instructions (triplets),
    duration, createdAt, updatedAt ; facultatifs : type, level, passingScore."""
    ids = [q['id'] for q in qs]
    assert len(ids) == len(set(ids)), 'id en double'
    for q in qs:
        if q['type'] == 'single':
            assert 0 <= q['ans'] < len(q['opts']), q['id']
            assert all(len(o) == 3 for o in q['opts']), q['id']
    lines = ['/**'] + [(' * ' + l).rstrip() for l in header.strip().split('\n')] + [' */', '',
             "import { Quiz, Question } from '../types';", '', 'const questions: Question[] = [']
    groups = {'easy': 'Faciles', 'medium': 'Moyennes', 'hard': 'Difficiles'}
    cur = None
    for q in qs:
        if q['difficulty'] != cur:
            cur = q['difficulty']
            n = sum(1 for x in qs if x['difficulty'] == cur)
            lines.append(f'  // --- Questions {groups[cur]} ({n}) ---')
        lines.append(question(q, meta['courseSlug']))
    lines += ['];', '', '// ============================================', '// Export du Quiz',
              '// ============================================', '',
              f"export const {meta['export']}: Quiz = {{",
              f"  id: {s(meta['id'])},",
              f"  type: {s(meta.get('type', 'module'))},",
              f"  courseSlug: {s(meta['courseSlug'])},"]
    if meta.get('level'):
        lines.append(f"  level: {s(meta['level'])},")
    for k in ('title', 'description', 'instructions'):
        lines.append(f"  {k}: {loc(meta[k], 2)},")
    lines += ['  questions,',
              f"  duration: {meta['duration']},",
              f"  passingScore: {meta.get('passingScore', 70)},",
              '  maxAttempts: 3,',
              '  shuffleQuestions: true,',
              '  shuffleOptions: false,',
              '  showCorrectAnswer: true,',
              "  showExplanation: 'after_submit',",
              '  allowReview: true,',
              f"  createdAt: {s(meta['createdAt'])},",
              f"  updatedAt: {s(meta['updatedAt'])},",
              '};', '', f"export default {meta['export']};", '']
    with open(path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    tot = sum(q['points'] for q in qs)
    dist = {}
    for q in qs:
        if q['type'] == 'single':
            dist['abcd'[q['ans']]] = dist.get('abcd'[q['ans']], 0) + 1
    print(f'{path} : {len(qs)} questions, {tot} points, bonnes réponses {dict(sorted(dist.items()))}')
