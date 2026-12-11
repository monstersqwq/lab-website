---
title: "The geometry of a feature"
date: 2026-03-12
authors: ["Example editor"]
summary: "A reading note on directions, distances, and the assumptions behind a representation."
category: "Reading note"
tags: ["Geometry","Interpretability"]
cover: "../../assets/representations.webp"
alt: "A folded violet loop composed of fine cross-sections."
featured: true
example: true
---

## Start with a direction

A vector representation gives each input a position. To ask whether a feature is present, one simple probe projects that position onto a chosen direction. The choice of direction is part of the question.

For a representation $h$ and a unit direction $u$, the signed projection is

$$
s(h) = h^\top u.
$$

## Make the assumptions visible

| Choice | Question to record |
| --- | --- |
| Origin | Which point counts as zero? |
| Scale | Are representations normalized? |
| Direction | How was the feature selected? |

A short implementation makes the measurement explicit.

```python
def projection(hidden, unit_direction):
    return sum(x * y for x, y in zip(hidden, unit_direction))
```

![A violet loop made of successive cross-sections.](../../assets/representations.webp)

The illustration is a geometric analogy. Each slice describes a local view of a continuous object.
