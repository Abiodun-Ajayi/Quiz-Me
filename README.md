#  Quiz App

A multi-subject quiz app. Pick as many subjects as you like, choose how many questions you want and whether to race a timer, then get a full breakdown of your results. Built with plain HTML, CSS and JavaScript.





## Features

- **10 subjects:** Mathematics, Physics, Chemistry, Biology, English, Computer Science, Economics, Geography, History and General Knowledge
- **Choose any combination of subjects**, with Select all and Clear
- Choose **5, 10, 15 or 20 questions**, and **no timer, 15s or 30s** per question
- Questions **and** answer options are shuffled every round (Fisher–Yates shuffle)
- Instant feedback with a short **explanation** for every question
- Results screen: score ring, **score per subject**, and a **review** of every answer
- Saves your **best score** and your last settings (`localStorage`)
- Keyboard support: `1`–`4` or `A`–`D` to answer, `Enter` to continue
- Works on phones

## Built with

- HTML5, CSS3 (Grid, Flexbox, `conic-gradient` score ring, custom properties)
- Vanilla JavaScript (no libraries)

## Adding your own subjects

All questions live in `questions.js`. To add a subject, copy one block and change it:


{
  id: "literature",
  name: "Literature",
  icon: "📚",
  questions: [
    {
      question: "Who wrote 'Death and the King's Horseman'?",
      options: ["Wole Soyinka", "Chinua Achebe", "Ola Rotimi", "J. P. Clark"],
      answer: "Wole Soyinka",
      explanation: "Soyinka wrote the play in 1975.",
    },
  ],
},
```

`answer` must match one of the `options` exactly. The new subject appears on the setup screen automatically.

## Run it locally

```bash
git clone https://github.com/YOUR-USERNAME/sharp-quiz.git
```

Open `index.html` in your browser. No internet connection is needed except for the font.

