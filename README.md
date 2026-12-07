# A–Z of Artificial Intelligence

An interactive, single-page atlas of human progress in AI: **26 entries, one per letter**,
from Aristotle's syllogism (350 BC) to AlphaGo Zero (2017).

No framework, no build step, no tracking. Three files and a data file.

```
index.html
css/style.css
js/data.js     ← all 26 entries live here
js/app.js      ← rendering, filtering, modal, keyboard
```

## Run it

Double-click `index.html`, or serve it:

```bash
cd ~/Desktop/AI-AZ-Atlas
python3 -m http.server 8899
# open http://127.0.0.1:8899
```

## What's in it

- **Alphabet rail** — A–Z, always visible, marks the letter you're reading, dims letters filtered out.
- **Era filters** — Foundations · The Birth · Winters · Statistical · Deep Learning · Generative.
- **Search** — matches letters, titles, people, summaries and the Chinese line; hits are highlighted. Press `/`.
- **Deep links** — `index.html#K` opens AlexNet directly; the modal writes the letter into the URL.
- **Entry modal** — full text, the people involved, the Chinese one-liner, and the legacy tag.
- **Editorial reading layout** — year column, oversized letter watermark, hairline rules, scroll progress bar.
- **Accessibility** — semantic headings, `aria-live` result count, focus-visible rings, `prefers-reduced-motion` respected, Esc closes, focus returns to the trigger.
- **Responsive** — single column under 760 px, chips wrap, rail scrolls horizontally.

## The 26

| | | | |
|---|---|---|---|
| A Aristotle's Logic (350 BC) | B Bayes' Theorem (1763) | C Cybernetics (1948) | D Dartmouth (1956) |
| E ELIZA (1966) | F First AI Winter (1974) | G GPT (2018) | H Hebbian Learning (1949) |
| I ImageNet (2009) | J Watson on Jeopardy! (2011) | K AlexNet (2012) | L LISP (1958) |
| M Perceptrons (1969) | N Backpropagation (1986) | O OpenAI (2015) | P The Perceptron (1958) |
| Q Q-Learning (1989) | R RLHF (2022) | S Shakey the Robot (1966) | T Turing Test (1950) |
| U Universal Approximation (1989) | V Von Neumann Architecture (1945) | W word2vec (2013) | X The XOR Problem (1969) |
| Y LeNet (1989) | Z AlphaGo Zero (2017) | | |

## Editing

Every entry is a plain object in `js/data.js`:

```js
{
  letter: 'K', year: 2012, yearLabel: '2012', era: 'deep',
  title: 'AlexNet',
  people: 'Alex Krizhevsky · Ilya Sutskever · Geoffrey Hinton',
  summary: '…two or three sentences…',
  zh: '一句中文总结',
  impact: 'The deep learning boom'
}
```

Add an entry and it appears in the rail, the timeline, the filters and search automatically.
Era colours and labels are defined in the same file under `eras`.
