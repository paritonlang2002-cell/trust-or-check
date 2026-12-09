# Trust or Check?

**A five-minute browser game that measures how well your trust in AI answers matches reality, and teaches you when to stop and check.**

**[Play the game](https://YOUR-USERNAME.github.io/trust-or-check/)** · Offline, single file · No accounts · No tracking

---

## Why this exists

AI chatbots write answers that sound equally confident whether they are right or wrong. Some learners believe everything (overtrust). Others believe nothing and lose a useful tool (undertrust). Most AI-literacy resources explain this problem. Very few measure it.

Trust or Check? measures it. It shows a learner a short AI-style answer, asks how sure they are, and then scores how well that confidence matched the truth. The aim is not to make learners distrust AI. It is to help them match their trust to the evidence and to know when to check.

## How it works

1. **Read** a short AI-style answer to a science or maths question.
2. **Decide:** is the answer *Correct* or *Flawed*?
3. **Rate** your confidence: *Not sure*, *Fairly sure* or *Very sure*.
4. **Reveal:** the game shows the truth, a one-line explanation, the type of error, and a quick way to check.
5. **Summary** after 12 questions: accuracy, average confidence, your overconfidence gap, accuracy at each confidence level, and a plain-language verdict with a practice tip.

A full round takes about 5 to 8 minutes. A 6-question quick demo is also included.

## Scoring (checkable by hand)

Each pair of choices becomes a probability that the AI answer is correct:

| Your choice | Probability |
|---|---|
| Correct + Very sure | 0.95 |
| Correct + Fairly sure | 0.80 |
| Correct + Not sure | 0.60 |
| Flawed + Not sure | 0.40 |
| Flawed + Fairly sure | 0.20 |
| Flawed + Very sure | 0.05 |

The score uses the **Brier score**:

```
Points = 100 × (1 − (probability − outcome)²)
```

where `outcome` is 1 if the AI answer was correct and 0 if it was flawed.

| Choice | If the AI answer was correct | If it was flawed |
|---|---|---|
| Correct + Very sure | 99.75 | 9.75 |
| Correct + Fairly sure | 96 | 36 |
| Correct + Not sure | 84 | 64 |
| Flawed + Not sure | 64 | 84 |
| Flawed + Fairly sure | 36 | 96 |
| Flawed + Very sure | 9.75 | 99.75 |

Confident mistakes cost the most, and honest uncertainty costs the least. The Brier score is a *proper* scoring rule, so reporting your true belief gives the best expected score. With only three confidence levels it is approximately proper. About 75 points is what a player with no skill would earn, so scores well above 75 reflect real judgement. The page runs 14 built-in self-tests on these numbers and shows the result in a badge.

## Features

- **Matched rounds.** Questions come in matched pairs. Round 1 uses one half of each pair and Round 2 uses the other, so the two rounds test the same skills with different content.
- **Balanced and fair.** Each round has 6 correct and 6 flawed answers, mixed in random order, with no more than three of the same kind in a row.
- **Five error types**, shown after every flawed answer: wrong number, wrong unit, plausible-but-false reason, overgeneralisation, and fake source.
- **A verification tip** for every question: recompute, check units, test an extreme case, or search the exact title.
- **Teacher view.** Paste students' results codes to see class averages, with no names and no server.
- **Paper version.** One button prints a 6-question sheet with an answer key and scoring table, for classrooms without devices.
- **Accessible and light.** One HTML file of about 80 KB. It works offline on low-end phones, supports keyboard navigation, and uses high contrast and readable fonts.

## Privacy by design

- No accounts, no server, no analytics, no cookies, no stored data.
- The page makes no network requests and loads no external files.
- Everything is calculated in the browser, and nothing leaves the device.
- The results code is the only thing a learner can choose to share. It holds aggregate numbers and an optional class label such as `9A`. It must never contain a name.

## Results code and teacher view

At the end of a round the game produces a short text code, for example:

```
TC-v2|R1|CLS:9A|N:12|ACC:67|CONF:78|GAP:+12|PTS:71.6|NS:3/4|FS:3/4|VS:2/4|BK:0.5|VF:40/40|K:XXX
```

| Field | Meaning |
|---|---|
| `R1` / `R2` / `DEMO` | Which round |
| `CLS` | Optional class label (no names) |
| `N`, `ACC`, `CONF`, `GAP`, `PTS` | Questions, accuracy %, mean confidence %, gap in points, average points |
| `NS`, `FS`, `VS` | Correct / total at *Not sure*, *Fairly sure*, *Very sure* |
| `BK`, `VF` | Question-bank version and number of verified questions |
| `K` | Checksum that catches typing errors |

Students paste their code into a shared sheet. The teacher pastes the lines into **Teacher view** and gets group averages by round, the number of over-, well- and under-calibrated students, and the change in average gap from Round 1 to Round 2.

> The code is **feedback, not assessment.** It is not tamper-proof, and the Round 1 to Round 2 comparison is a group average, not a link between individuals. Please do not use it for grading or ranking.

## The question bank

- **40 questions in 20 matched pairs** across mechanics, light and sound, electricity, space and Earth science, and basic maths and units.
- Every question has a **verification record** (source, method and date). See [`VERIFICATION_LOG.md`](VERIFICATION_LOG.md). Sources include NASA, NOAA, NIST, JPL and OpenStax, and the arithmetic items were recomputed.
- The two fake-source questions cite invented reports on purpose. The facts in them are real, but the references do not exist.

### Adding your own questions

The bank is plain JavaScript data. Each pair is two items that share a topic, truth, error type and difficulty:

```js
pair("P19", { topic: "Mechanics", difficulty: "easy", truth: "flawed", errorType: "wrong_number" },
  { text: "…AI-style answer A…",
    explanation: "…why it is wrong…", correctVersion: "…",
    checkTip: "…how to check…", source: "…named source…" },
  { text: "…AI-style answer B (different content, same skill)…",
    explanation: "…", correctVersion: "…", checkTip: "…", source: "…" })
```

Rules that keep the game fair:

1. One clear claim per item, a documented correct version and a named source.
2. A flawed item contains exactly **one** flaw.
3. Keep difficulty independent of truth, so players cannot guess from style.
4. Use `conflictsWith` when one item would give another away.
5. Set `verified: true` only after you have opened the source yourself.

## Repository contents

| File | Purpose |
|---|---|
| `index.html` | The complete game (the question bank is built in) |
| `question_bank_v0.5.js` | The question bank as a standalone data file |
| `VERIFICATION_LOG.md` | Evidence and sources for each question |
| `README.md` | This file |

## Run it

- **Online:** open the live link above.
- **Locally:** download `index.html` and double-click it. No installation or internet connection is needed.
- **Host your own copy:** push `index.html` to a public repository, then go to *Settings → Pages* and choose the `main` branch and `/ (root)`.

## Limitations

- The bank is small and curated, so results describe calibration on *these items*, not a general trait.
- Three confidence levels are coarse, and each level holds few items in a 12-question round, so the bars are feedback and not precise measurement.
- Players may learn the item styles, so the bank should be extended over time.
- It measures one dimension of AI literacy, not all of it.
- It uses written statements, not live conversations with a real AI.
- No claim is made that the game improves learning. Any usage numbers reported for it are descriptive only.

## Licence

Code: MIT. Question bank: CC BY 4.0. *(Add the matching `LICENSE` files before publishing, or change this section to the licence you prefer.)*

## Author

**Pariton Langpoklakpam**, independent researcher, Imphal, Manipur, India. [GitHub](https://github.com/YOUR-USERNAME) · [LinkedIn](https://www.linkedin.com/in/YOUR-PROFILE)

## References

Brier, G. W. (1950). *Verification of forecasts expressed in terms of probability.* Monthly Weather Review.
Parasuraman, R., & Riley, V. (1997). *Humans and automation: use, misuse, disuse, abuse.* Human Factors.
Lee, J. D., & See, K. A. (2004). *Trust in automation: designing for appropriate reliance.* Human Factors.

*(Confirm each reference against the original before keeping it in the repository.)*
