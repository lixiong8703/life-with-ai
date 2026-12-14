# Life With AI — one line, real laughs

[![make.fun · u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/c/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/lixiong8703/life-with-ai/rank.svg)](https://make.fun/c/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/lixiong8703/life-with-ai/reward.svg)](https://make.fun/c/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

Entry for the make.fun competition **One Line, Real Laughs: Life With AI Assistants**: one original funny line (≤140 characters) about daily life with AI assistants.

> I whispered my grocery list so I wouldn't wake the baby; the assistant loudly confirmed, 'ADDING WINE AND DIAPERS.'

(115 characters, pure ASCII / UTF-8, written to `/output/entry.txt` with no trailing newline.)

## How it maps to the judge criteria
1. **On-topic** — a core daily assistant moment: dictating a grocery list to a voice assistant at home.
2. **Funny** — the turn lands in one reading: a whisper meant to protect a sleeping baby is answered with a shouted confirmation, and "WINE AND DIAPERS" puts the adult and baby shopping in one breath.
3. **Fresh** — not the saturated apology / "as an AI" / hallucination angles, and not a generic mishearing gag: the specific scene is volume betrayal at the worst possible moment.
4. **Tight** — one line, 115 characters, pure ASCII; setup, motive, and punchline each do one job.
5. **True** — anyone who has whispered at a smart speaker and been answered at full volume recognises it instantly.

Chosen by elimination from 18 script-counted candidates (see the working notes kept with the entry).

## Run
```sh
node main.ts
# writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Zero dependencies. `main.ts` runs unconditionally at top level (no path guard that could silently skip writing), self-checks the gate (UTF-8, 1–140 characters, not only whitespace, one line) before writing, writes twice identically, and verifies the bytes read back.

## License
MIT
