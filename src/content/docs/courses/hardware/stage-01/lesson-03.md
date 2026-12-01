---
title: "第 3 课　电容需要多久才能充上电"
sidebar:
  order: 3
---

## 教程

用 10 kΩ 和 100 nF 做一阶低通，时间常数为 1 ms。仿真给入 0–3.3 V 方波，让高、低电平各持续至少 5 ms，观察一个时间常数后输出约达到终值变化量的 63%。改成 1 µF，先手画新曲线，再运行瞬态仿真。留到下一阶段上示波器实测。

## 视频导学

跟着设置仿真时长和激励，找出可以用游标读出的一段充电曲线。 [观看视频 · ADI · LTspice 瞬态仿真](https://www.analog.com/en/resources/media-center/videos/6368296727112.html)

## 实操步骤

1. 搭建串联 R、对地 C 的仿真电路，在电容两端放测量标记。
2. 设方波低、高电平各 5 ms，运行多个周期；从上升沿量到目标电平的 63%。
3. 仅将电容改为 1 µF，再将半周期延到 50 ms，比较两次的峰值和充电时间。

## 验收与记录

交出计算、仿真曲线和一项待验证的偏差来源；能指出若周期太短，为什么输出达不到 3.3 V。先看 ADI 的瞬态分析演示，再做 MIT 的一阶电路练习。[LTspice 瞬态仿真视频](https://www.analog.com/en/resources/media-center/videos/6368296727112.html) · [MIT 6.002 实验与习题](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/download/)
