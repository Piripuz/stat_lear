---
theme: apple-basic
colorSchema: light

defaults:
    layout: center
    transition: fade

addons:
  - slidev-component-progress

title: Statistical Learning
author: Pietro Giardina

presenter: true

---

# Statistical Learning

Lecture 1

Pietro Giardina · [pietro.giardina@unicaen.fr](mailto:pietro.giardina@unicaen.fr)

---
section: 'Introduction'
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
<li v-click="2">Open weights solutions exist and are usually cheaper than big closed source models</li>
<li v-click="2">If needed, I can help setting them up</li>
</ul>

---

# Brief Outline

| Date         | Topic                                                           |
|--------------|-----------------------------------------------------------------|
| 08/1 (Today) | Course introduction: administrative things, Python, data, model |
| 15/1         | Linear Models for Supervised Learning                           |
| 22/1         | Tree-based and Ensemble Models                                  |
| 29/1         | Model Evaluation                                                |
| 5/2          | Models for Unsupervised Learning                                |
| 12/2         | Brief intro to Neural Networks                                  |

---
section: 'Python'
---

# Python in Machine Learning

Python is the leading programming language in Machine Learning.

- Python **is not** a fast language
- Its fortune is due to a huge number of good libraries
- Python has a high level of abstraction
- The language is expressive and simple

---

# Why Python?

With the right library, complex models can be executed with very simple commands

```python
from sklearn.ensemble import RandomForestClassifier

classifier = RandomForestClassifier()
classifier.fit(X_train, Y_train)

classifier.predict(X_future)
```

---

# Using LLMs in Python

- LLMs speak Python extremely well.
- Its readability favours easy comprehension of generated code, and of what is unneeded
- **Advice:** LLMs adhere to the KISS principle/Occam's razor

---

# Exam
