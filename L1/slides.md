---
theme: apple-basic
colorSchema: light

defaults:
    layout: center
    transition: fade

title: Statistical Learning
author: Pietro Giardina

presenter: true

---

# Statistical Learning

Lecture 1

Pietro Giardina · [pietro.giardina@unicaen.fr](mailto:pietro.giardina@unicaen.fr)

---
section: 'About the course'
---

# Structure of the course

- From next week: 1h class, 1h exercise session
- Exercises on jupyter notebooks

---

# Jupyter Notebooks

---

# Use of LLMs/<em>AI</em>

<v-clicks>

- People **do** use LLMs for programming
- I do not encourage students to use LLMs, neither I discourage them from
- You do need at least to understand what the LLM does

</v-clicks>

---

# What LLM?

<ul>
<li v-click="1">LLMs need a lot of compute power: you will unlikely get them for free</li>
<li v-click="2">Open weights solutions exist and are usually cheaper than big closed source models. They may be way cheaper.</li>
<li v-click="2">If needed, I can help setting them up</li>
</ul>

---

# Brief Outline

| Date         | Lecture duration | Topic                                                           |
|--------------|------------------|-----------------------------------------------------------------|
| 08/1 (Today) | 2h               | Course introduction: administrative things, Python, data, model |
| 15/1         | 1h               | Linear Models for Supervised Learning                           |
| 22/1         | 1h               | Tree-based and Ensemble Models                                  |
| 29/1         | 1h               | Model Evaluation                                                |
| 5/2          | 1h               | Models for Unsupervised Learning                                |
| 12/2         | 1h               | Brief intro to Neural Networks                                  |

---

# Exam

The exam will be a project - applying ML techniques to some dataset.

* You will have considerable freedom in choosing what to work on
* Grade will be determined by the value of the idea behind the project
* Do not hesitate in asking for help if you have questions

---
section: 'Introduction'
---

# Machine learning

The field of machine learning saw huge improvements in recent years:

<v-click>

<div class="timeline">
<div class="item"><span class="year">1997</span><b>Chess</b> — Deep Blue beats world champion Garry Kasparov</div>
<div class="item"><span class="year">2015</span><b>Image recognition</b> — deep networks surpass human error on ImageNet</div>
<div class="item"><span class="year">2016</span><b>Go</b> — AlphaGo beats world champion Lee Sedol 4–1</div>
<div class="item"><span class="year">2016</span><b>Speech recognition</b> — Microsoft reaches human parity on conversational speech</div>
<div class="item"><span class="year">2019</span><b>StarCraft II</b> — AlphaStar reaches Grandmaster level (top 0.2%)</div>
<div class="item"><span class="year">2020</span><b>Breast cancer screening</b> — AI outperforms radiologists on breast cancer detection</div>
<div class="item"><span class="year">2020</span><b>Language models</b> — GPT-3 shows few-shot learning at scale</div>
<div class="item"><span class="year">2020</span><b>Protein folding</b> — AlphaFold2 predicts structures at near-experimental accuracy</div>
<div class="item"><span class="year">2025</span><b>Competitive programming</b> — reasoning models match top gold-medal level at ICPC World Finals</div>
<div class="item"><span class="year">2026</span><b>Millennium problems</b> — LLM-assisted proofs of Navier–Stokes, Riemann Hypothesis and BSD</div>
</div>

<span style="font-size: 0.8rem">Table inspired by [Finn Årup Nielsen's blog](https://finnaarupnielsen.wordpress.com/2015/03/15/status-on-human-vs-machines/).</span>

</v-click>

<style>
.timeline {
  border-left: 3px solid #c0392b;
  padding-left: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  text-align: left;
  margin-top: 1rem;
}
.timeline .item {
  position: relative;
  font-size: 0.9rem;
  line-height: 1.3;
}
.timeline .item::before {
  content: "";
  position: absolute;
  left: -1.42rem;
  top: 0.25rem;
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: #c0392b;
}
.timeline .year {
  font-weight: 700;
  color: #c0392b;
  margin-right: 0.35rem;
}
</style>

---

# Machine Learning vs Econometrics

Machine learning and econometrics share part of the setting,
but differ in focus and goals:

<v-clicks>

 * **Goal** - We focus on accuracy of future prediction rather than the actual data-generating process: models can be nearly black-box.
 * **Assumptions** - Minimal assumptions: models are allowed to be data-driven.
 * **Data** - The data can be large, unstructured samples, such as images and text.
 * **Validation** - Model evaluation is mainly empirical, instead of relying on theoretical properties.

</v-clicks>

---
section: 'Python'
---

# Python in Machine Learning

<v-clicks lists="1">

Python is the leading programming language in Machine Learning.


- Python **is not** a fast language
- Its fortune is due to a huge number of good libraries
- Python has a high level of abstraction
- The language is expressive and simple

</v-clicks>

---

# Why Python?

With the right library, complex models can be executed with very simple commands

<v-click>

```python
from sklearn.ensemble import RandomForestClassifier

classifier = RandomForestClassifier()
classifier.fit(X_train, Y_train)

classifier.predict(X_future)
```

</v-click>

---

<KissAnimation />

---

# Fundamental Libraries

Mainstream and fundamental libraries for machine learning:

<v-clicks>

| Library        | Usage                                                                                  |
|----------------|----------------------------------------------------------------------------------------|
| `numpy`        | Numerical and scientific computing                                                     |
| `pandas`       | Data analysis and handling                                                             |
| `matplotlib`   | Plots. Very powerful                                                                   |
| `scikit learn` | Machine Learning library. All the main ML algorithms, main library used in the course. |

</v-clicks>

<style>
thead { display: none; }
</style>


---

# Other Libraries

| Library                       | Usage                                         |
|-------------------------------|-----------------------------------------------|
| `seaborn`                     | Simpler plotting. Not too powerful            |
| `scipy`                       | More functions for scientific computing       |
| `pytorch`                     | Deep Learning                                 |
| `opencv`                      | Computer vision                               |
| `transformers` (hugging face) | Deep Learning for Natural Language Processing |

<v-click>

Being a general-purpose programming language, python's ecosystem is huge and well integrated with all of this.

</v-click>

---
class: pipeline-slide
---

# Typical Pipeline

```mermaid
%%{init: {
  "look": "classic",
  "flowchart": {
    "padding": 26,
    "nodeSpacing": 40,
    "rankSpacing": 40,
    "wrappingWidth": 290,
    "minNodeWidth": 240
  },
  "themeVariables": { "fontSize": "26px" },
  "themeCSS": ".marker { overflow: visible; } .marker path { transform: scale(2.4); transform-box: fill-box; transform-origin: 100% 50%; } .step { text-align: left; } .step b { font-size: 1.1em; } .step ul { margin: 0.5em 0 0 1.1em; padding: 0; line-height: 1.5; }"
}}%%
flowchart LR
  A("<div class='step'><b>Data import and processing</b><ul><li>pandas</li><li>numpy</li></ul></div>")
  B("<div class='step'><b>Model training and prediction</b>\nDepending on the use case: <ul><li>scikit-learn</li><li>pytorch</li><li>transformers</li></ul></div>")
  C("<div class='step'><b>Display of data and model predictions</b><ul><li>matplotlib</li><li>seaborn</li></ul></div>")

  A --> B --> C

  classDef box fill:#f8f9fb,stroke:#3b4252,stroke-width:2.5px,color:#222,rx:16,ry:16;
  class A,B,C box;
  linkStyle default stroke:#3b4252,stroke-width:6px;
```

<style>
.pipeline-slide { display: flex; flex-direction: column; justify-content: center; }
.pipeline-slide .my-auto { width: 100%; }
.pipeline-slide h1 { text-align: center; }
</style>

---
section: 'Data'
---

# What is Data?

Data is whatever kind of recorded information:

<v-clicks lists="1">

  * Numbers
  * Objects
  * Images
  * Text
  * ...

It can be thought of as a standardized measurement of objects of the same basic type.

Each of such measurement of a single object is called *observation*, or *data point*.
It will be described by a number of *features*

</v-clicks>

---

# Features

<v-click>

A *feature* (or *attribute*, *property*) is a recordable characteristic of a data point, 
used as input to a model.

</v-click>
<v-click>

## Example

Suppose we are trying to distinguish working days from holidays.
We could want to use features such as

* Number of day in the month
* Name of the month

</v-click>
<v-click>

Other features exist, but may not be useful.
These include for instance

* Maximum temperature of the day in Caen
* The moon phase in Caen

</v-click>

---

# Kinds of features

<v-clicks lists="1">

Apart from being more or less informative, features can fall into two categories: **qualitative** and **quantitative**.

* The maximum temperature in Caen is a **quantitative** feature: it is numerical, and a value can be bigger than another one.
* The moon phase is a **qualitative** feature: it takes values in a finite set, and there is no clear ordering of its values.

For handling qualitative features, numeric codes are derived from them.
The process of finding out a numeric code is an *encoding*

</v-clicks>

---

# Encoding

