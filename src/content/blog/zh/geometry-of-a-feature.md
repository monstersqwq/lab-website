---
title: "特征的几何"
summary: "从方向和距离出发，理解我们在分析表征时作了哪些假设。"
date: "2026-03-12"
authors: ["示例编辑"]
category: "读书笔记"
tags: ["几何","可解释性"]
cover: "../../../assets/representations.webp"
alt: "由密集截面构成的紫色环形曲面。"
featured: true
example: true
---

## 从一个方向出发

向量表征为每个输入指定一个位置。要判断某个特征是否存在，一种简单的探测方法是把这个位置投影到选定的方向上。选择哪个方向，本身就是研究问题的一部分。

对于表征 $h$ 和单位方向向量 $u$，有符号投影为

$$
s(h) = h^\top u.
$$

## 写清测量的假设

| 选择 | 需要记录的问题 |
| --- | --- |
| 原点 | 哪个位置对应零点？ |
| 尺度 | 是否对表征做了归一化？ |
| 方向 | 如何选定特征方向？ |

下面的代码给出了这一测量的计算过程。

```python
def projection(hidden, unit_direction):
    return sum(x * y for x, y in zip(hidden, unit_direction))
```

![一系列相邻截面组成一个紫色圆环。](../../../assets/representations.webp)

这幅图提供了一个几何类比：每个截面都呈现了同一连续物体的一个局部。
