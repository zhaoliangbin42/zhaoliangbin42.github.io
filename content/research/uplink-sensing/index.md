---
title: "High-Resolution Uplink Sensing in Millimeter-Wave ISAC Systems"
description: "从毫米波上行通信中，估计目标的角度、距离与速度。"
paper: "uplink-sensing"
translationKey: "research-uplink-sensing"
draft: false
---

## 论文信息

{{< publication >}}

## 简介

代码仿真了一个基于毫米波混合阵列的上行感知框架，用于高精度目标参数估计。仿真场景包含具有不同距离、速度和到达角的静态目标与动态目标。系统首先进行高分辨率到达角估计，再利用基于到达角的二维 FFT-MUSIC（AB2FM）算法估计目标参数。

## 方法

### 到达角估计

基于频域平滑的 MUSIC 算法进行高分辨率到达角估计。

### 波束形成

支持 Bartlett、零空间、SINR 优化以及混合波束形成策略。

### 多普勒与时延联合估计

利用基于到达角的二维 FFT-MUSIC（AB2FM）算法，联合估计目标的多普勒与时延。

## 代码与复现

MATLAB 仿真包含角度估计、波束形成与时延—多普勒估计。Main.m 设置场景，Params.m 配置阵列和信号参数。

[查看完整的代码与实现说明](/codes/ab2fm/)。

## 引用

{{< publication "citation" >}}
