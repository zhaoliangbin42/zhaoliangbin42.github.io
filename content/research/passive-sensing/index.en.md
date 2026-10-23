---
title: "Passive Sensing for Multiple Vehicles in Bi-Static ISAC Systems"
description: "Sensing multiple vehicles in a bistatic system with unsynchronized clocks."
paper: "passive-sensing"
translationKey: "research-passive-sensing"
draft: false
---

## Publication

{{< publication >}}

## Overview

The code simulates a bi-static Integrated Sensing and Communication (ISAC) system for passive sensing of multiple vehicles. It includes forward-backward smoothing for snapshot augmentation, SWIP-MUSIC combining periodogram and MUSIC methods for time-offset estimation, and periodogram-based joint Doppler–delay estimation.

## Method

### Forward-backward smoothing

FBS (Forward-Backward Smoothing) for snapshot augmentation.

### Time-offset estimation

SWIP-MUSIC combines periodogram and MUSIC methods for time-offset estimation.

### Joint Doppler–delay estimation

Joint Doppler–delay estimation using periodogram-based algorithms.

## Code and reproduction

Run main.m to start the simulation and adjust parameters in params.m. The repository also includes the conference presentation as LaTeX source and PDF.

[Read the implementation notes](/en/codes/swip_music/).

## Citation

{{< publication "citation" >}}
