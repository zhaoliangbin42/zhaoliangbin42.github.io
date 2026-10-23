---
title: "Passive Sensing for Multiple Vehicles in Bi-Static ISAC Systems"
description: "在时钟不同步的双基地系统中，感知多辆车的运动。"
paper: "passive-sensing"
translationKey: "research-passive-sensing"
draft: false
---

## 论文信息

{{< publication >}}

## 简介

代码仿真了一个双基地通信感知一体化（ISAC）系统，用于对多辆车进行被动感知。主要包括用于快拍扩增的前后向平滑算法、结合周期图与 MUSIC 的 SWIP-MUSIC 时偏估计，以及基于周期图的多普勒与时延联合估计。

## 方法

### 前后向平滑

利用前后向平滑（FBS）算法扩增快拍。

### 时偏估计

SWIP-MUSIC 结合周期图与 MUSIC 方法进行时偏估计。

### 多普勒与时延联合估计

利用基于周期图的算法，联合估计多普勒与时延。

## 代码与复现

从 main.m 运行仿真，在 params.m 中调整参数。仓库还包含会议演示的 LaTeX 源文件与 PDF。

[查看完整的代码与实现说明](/codes/swip_music/)。

## 引用

{{< publication "citation" >}}
