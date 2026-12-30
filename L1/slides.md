---
theme: apple-basic
colorSchema: light

defaults:
    layout: center
    transition: fade

title: Statistical Learning
author: Pietro Giardina

presenter: true

layout: intro
---

# Statistical Learning

Lecture 1 - 08/01

Pietro Giardina · [pietro.giardina@unicaen.fr](mailto:pietro.giardina@unicaen.fr)

---
section: 'About the course'
layout: section
---

# About the course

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
layout: section
---

# Introduction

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
layout: section
---

# Python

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
layout: section
---

# Data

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
* The moon phase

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

<v-clicks>

When turning a qualitative feature into a number,
the feature is embedded in some numerical space and inherits its topological properties:
we now have some notion of *closeness*.

Encodings can be more or less natural and expressive,
and it is nice to keep this in mind when designing a model

</v-clicks>

<!-- Examples with natural language are not bad - synonims should be close -->

---

# Dummy dataset

Suppose you have a dataset about cars

<div v-click="1">
<table>
<thead>
<tr>
<th><span v-click="4" class="qual">Manufacturer</span></th>
<th><span v-click="3" class="quant">Year</span></th>
<th><span v-click="4" class="qual">Color</span></th>
<th><span v-click="3" class="quant">Power</span></th>
</tr>
</thead>
<tbody v-click="2">
<tr>
<td><span v-click="4" class="qual">Citroen</span></td>
<td><span v-click="3" class="quant">2009</span></td>
<td><span v-click="4" class="qual">green</span></td>
<td><span v-click="3" class="quant">54.32 hp</span></td>
</tr>
<tr>
<td><span v-click="4" class="qual">Peugeot</span></td>
<td><span v-click="3" class="quant">2007</span></td>
<td><span v-click="4" class="qual">red</span></td>
<td><span v-click="3" class="quant">35 hp</span></td>
</tr>
<tr>
<td><span v-click="4" class="qual">Renault</span></td>
<td><span v-click="3" class="quant">2005</span></td>
<td><span v-click="4" class="qual">blue</span></td>
<td><span v-click="3" class="quant">46.4 hp</span></td>
</tr>
</tbody>
</table>
</div>

<p v-click="2">
What features are <span v-click="3" class="quant">quantitative</span>? What are <span v-click="4" class="qual">qualitative</span>?
</p>

<div v-click="5">
How should the <span style="color: red">qualitative</span> features be encoded?
</div>

<style>
.quant.slidev-vclick-target,
.qual.slidev-vclick-target {
  opacity: 1 !important;
}
.quant.slidev-vclick-prior,
.quant.slidev-vclick-current {
  color:green;
}
.qual.slidev-vclick-prior,
.qual.slidev-vclick-current {
  color: red;
}
</style>

---

# Encoding

Consider the *color* feature. How can numerical codes represent it?

<div v-click="1">

First idea: just take integer numbers for them:

<div v-click="2" class="move-trigger"></div>

<svg class="encoding" viewBox="0 0 660 290" width="100%" style="max-width: 660px">
  <g class="axis">
    <line x1="80" y1="230" x2="640" y2="230" stroke="currentColor" stroke-width="2"></line>
    <line x1="160" y1="220" x2="160" y2="240" stroke="currentColor" stroke-width="2"></line>
    <line x1="360" y1="220" x2="360" y2="240" stroke="currentColor" stroke-width="2"></line>
    <line x1="560" y1="220" x2="560" y2="240" stroke="currentColor" stroke-width="2"></line>
    <text x="160" y="264" text-anchor="middle">0</text>
    <text x="360" y="264" text-anchor="middle">1</text>
    <text x="560" y="264" text-anchor="middle">2</text>
  </g>

  <text x="10" y="20">Color</text>
  <text x="150" y="20">Numerical code</text>
  <line class="sep" x1="10" y1="28" x2="320" y2="28"></line>

  <rect class="cell cell-green" x="10" y="30" width="44" height="30" rx="4" fill="green"></rect>
  <text x="150" y="51">0</text>
  <line class="sep" x1="10" y1="64" x2="320" y2="64"></line>
  <rect class="cell cell-red" x="10" y="68" width="44" height="30" rx="4" fill="red"></rect>
  <text x="150" y="89">1</text>
  <line class="sep" x1="10" y1="102" x2="320" y2="102"></line>
  <rect class="cell cell-blue" x="10" y="106" width="44" height="30" rx="4" fill="blue"></rect>
  <text x="150" y="127">2</text>
  <line class="sep" x1="10" y1="140" x2="320" y2="140"></line>

  <rect class="dot green" x="10" y="30" width="44" height="30" rx="4" fill="green"></rect>
  <rect class="dot red" x="10" y="68" width="44" height="30" rx="4" fill="red"></rect>
  <rect class="dot blue" x="10" y="106" width="44" height="30" rx="4" fill="blue"></rect>
</svg>

</div>

<div v-click="3">
Why is <span style="color: green">green</span> closer to <span style="color: red">red</span> than to <span style="color: blue">blue</span>?
</div>

<style>
.encoding text {
  fill: currentColor;
  font-family: inherit;
  font-size: 18px;
}
.encoding .sep {
  stroke: currentColor;
  stroke-opacity: 0.2;
  stroke-width: 1;
}
.encoding .cell {
  transition: opacity 0.4s ease;
}
.encoding .dot {
  transform: translate(0px, 0px);
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}
.encoding .axis {
  opacity: 0;
  transition: opacity 0.4s ease;
}
.move-trigger.slidev-vclick-prior + .encoding .axis,
.move-trigger.slidev-vclick-current + .encoding .axis {
  opacity: 1;
}
.move-trigger.slidev-vclick-prior + .encoding .cell,
.move-trigger.slidev-vclick-current + .encoding .cell {
  opacity: 0.35;
}
.move-trigger.slidev-vclick-prior + .encoding .green,
.move-trigger.slidev-vclick-current + .encoding .green {
  transform: translate(128px, 185px);
}
.move-trigger.slidev-vclick-prior + .encoding .red,
.move-trigger.slidev-vclick-current + .encoding .red {
  transform: translate(328px, 147px);
  transition-delay: 0.1s;
}
.move-trigger.slidev-vclick-prior + .encoding .blue,
.move-trigger.slidev-vclick-current + .encoding .blue {
  transform: translate(528px, 109px);
  transition-delay: 0.2s;
}
</style>

---

# One-hot encoding

<v-clicks tables="1">

Instead of encoding the features in $\mathbb{N}$, we encode them in $\mathbb{N}^n$, where $n$ is the number of possible categories.

Suppose the possible colours are red, green and blue. $n = 3$.

| Colour | Numerical code                              |
|--------|---------------------------------------------|
| <span class="swatch" style="background: red"></span>   | $\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$ |
| <span class="swatch" style="background: green"></span> | $\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ |
| <span class="swatch" style="background: blue"></span>  | $\begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$ |

</v-clicks>

<style>
table {
  font-size: 0.8em;
}
.swatch {
  display: block;
  width: 40%;
  height: 2.5em;
  border-radius: 4px;
}
</style>

---

# One-hot encoding: pros and cons

<v-clicks depth="2">

  * <span style="color: green; font-weight: bold">Pros:</span>
    * No implicit ordering exists on dimensions
    * Categories are properly separated
  * <span style="color: red; font-weight: bold">Cons:</span>
    * A priori, a large number of parameters must be handled
    * Loss of flexibility for categories that could be slightly dependant

</v-clicks>

<!-- Colours are indeed slightly dependant: purple is blue + red -->

---

# Key Takeouts on Data

* **Data** are information about the world, and are distinguished by the values of their **features**
* Features can be quantitative or qualitative
* Qualitative features need to be turned to numbers. Encodings should be carefully designed

---

# Example Datasets

To give some intuition, here are some famous datasets in the ML community

---
layout: image-left
image: ./images/irissetosa.jpg
---

# Iris dataset

Observation about some observed flower species (*iris setosa, iris versicolor* and *iris virginica*).

- 4 quantitative features: sepal length, sepal width, petal length, petal width
- Task: predict the species from the four measurements

| Sepal length | Sepal width | Petal length | Petal width | Species    |
|--------------|-------------|--------------|-------------|------------|
| 5.1          | 3.5         | 1.4          | 0.2         | setosa     |
| 7.0          | 3.2         | 4.7          | 1.4         | versicolor |

---
class: mnist-slide
---

# MNIST dataset

A dataset about handwritten digit recognition.

- Images of handwritten digits 0–9
- Each image is a 28×28 grid of grayscale pixels (values 0–255)
- Task: predict the digit shown in the image

<div class="mnist-gallery">
  <figure><img src="./images/mnist/digit_1.png"><figcaption>1</figcaption></figure>
  <figure><img src="./images/mnist/digit_2.png"><figcaption>2</figcaption></figure>
  <figure><img src="./images/mnist/digit_3.png"><figcaption>3</figcaption></figure>
  <figure><img src="./images/mnist/digit_6.png"><figcaption>6</figcaption></figure>
  <figure><img src="./images/mnist/digit_2_2.png"><figcaption>2</figcaption></figure>
  <figure><img src="./images/mnist/digit_4.png"><figcaption>4</figcaption></figure>
  <figure><img src="./images/mnist/digit_1_2.png"><figcaption>1</figcaption></figure>
</div>

<style>
.mnist-slide {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.mnist-gallery {
  display: flex;
  justify-content: space-between;
  gap: 0.4rem;
  margin-top: 1rem;
}
.mnist-gallery figure {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  text-align: center;
}
.mnist-gallery img {
  width: 6rem;
  image-rendering: pixelated;
}
.mnist-gallery figcaption {
  font-size: 1.4rem;
}
</style>

---
layout: iframe-right
url: https://archive.ics.uci.edu/datasets
---

# Other Online Datasets

Lots of different datasets are available online,
and many of this can are economics-related.

The [UCI](https://archive.ics.uci.edu/datasets) website is an excellent source
for benchmark datasets.
