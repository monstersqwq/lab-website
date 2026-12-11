---
title: "Reading a training curve"
date: 2026-02-19
authors: ["Example editor"]
summary: "How the choice of axes and checkpoints frames a question about learning."
category: "Methods"
tags: ["Methods","Learning dynamics"]
cover: "../../assets/dynamics.webp"
alt: "Green parallel lines fold into a continuous wave."
featured: false
example: true
---

## Choose the horizontal axis

Training steps, tokens, and compute measure different quantities. Before comparing two curves, write down what a shared position on the horizontal axis means.

## Record the sampling interval

The space between checkpoints limits what the curve can resolve. A change somewhere between two measurements has an interval of possible times. Reporting that interval preserves a useful piece of uncertainty.
