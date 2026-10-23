---
title: "High-Resolution Uplink Sensing in Millimeter-Wave ISAC Systems"
description: "Estimating angles, ranges, and velocities from millimeter-wave uplink signals."
paper: "uplink-sensing"
translationKey: "research-uplink-sensing"
draft: false
---

## Publication

{{< publication >}}

## Overview

The code simulates an uplink sensing framework based on millimeter-wave hybrid arrays, enabling high-precision target parameter estimation. The simulation generates a scene with static and dynamic targets, each with different distances, velocities, and angles of arrival (AoA). The system first performs high-resolution AoA estimation followed by AoA-based 2D-FFT-MUSIC (AB2FM) for target parameter estimation.

## Method

### AoA estimation

High-resolution AoA estimation using MUSIC based on frequency-domain smoothing.

### Beamforming

Multiple beamforming strategies, including Bartlett, Null-Space, SINR optimization, and hybrid approaches.

### Joint Doppler–delay estimation

AoA-based 2D-FFT-MUSIC (AB2FM) for joint Doppler–delay estimation.

## Code and reproduction

The MATLAB simulation includes angle estimation, beamforming, and delay–Doppler estimation. Main.m sets up the scenario; Params.m configures the array and signal parameters.

[Read the implementation notes](/en/codes/ab2fm/).

## Citation

{{< publication "citation" >}}
