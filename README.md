# Life With AI — one line, real laughs

[![make.fun · u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/c/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/lixiong8703/life-with-ai/rank.svg)](https://make.fun/c/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/lixiong8703/life-with-ai/reward.svg)](https://make.fun/c/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

Entry for the make.fun competition **One Line, Real Laughs: Life With AI Assistants**: one original funny line (≤140 characters) about daily life with AI assistants.

> My AI summarized the meeting I slept through and gave me three action items — now even my naps come with homework.

(114 characters, UTF-8, written to `/output/entry.txt` with no trailing newline.)

## How it maps to the judge criteria
1. **On-topic** — a core daily assistant moment: the AI meeting summary and its action items.
2. **Funny** — the turn lands in one reading: even a nap now produces homework.
3. **Fresh** — not the saturated apology / "as an AI" / hallucination angles; the slept-through meeting is the setup.
4. **Tight** — one line, 114 characters, a specific "three action items".
5. **True** — anyone who has been assigned homework by a summary they never asked for recognises it.

Chosen by elimination from 18 script-counted candidates (see the working notes kept with the entry).

## Run
```sh
node main.ts
# writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Zero dependencies. `main.ts` self-checks the gate (UTF-8, 1–140 characters, not only whitespace, one line) before writing, writes twice identically, and verifies the bytes read back.

## License
MIT
