---
title: "High-Resolution Uplink Sensing in Millimeter-Wave ISAC Systems"
date: 2025-11-16
image: "index.assets/banner.png"
author: "Liangbin"
math: true
translationKey: "code-ab2fm"
summary: "Simulation for paper \"High-Resolution Uplink Sensing in Millimeter-Wave ISAC Systems\""
updated_date: 2025-11-16
paper_url: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11071294"
github_url: "https://github.com/zhaoliangbin42/UplinkSensing_mmWave"
---

The examples use MATLAB 2025a. The code is available under the [MIT license](https://opensource.org/licenses/MIT).

## Introduction

This repository provides a demonstrative implementation of the algorithms presented in the paper ["High-Resolution Uplink Sensing in Millimeter-Wave ISAC Systems"](https://arxiv.org/abs/2503.10107). The code simulates an uplink sensing framework based on millimeter-wave hybrid arrays, enabling high-precision target parameter estimation.

The simulation generates a scene with $L_s$ static targets and $L_d$ dynamic targets, each with different distances, velocities, and angles of arrival (AoA). The system first performs high-resolution AoA estimation followed by AoA-based 2D-FFT-MUSIC (AB2FM) for target parameter estimation.

Key features of this implementation include:
1. **High-resolution AoA estimation** using MUSIC algorithm based on frequency domain smoothing.
2. **Line-of-Sight (LoS) path detection**.
3. **Multiple beamforming strategies**, including Bartlett beamformer, Null-Space method, SINR optimization method, and hybrid approaches.
4. **AoA-based 2D-FFT-MUSIC (AB2FM)** algorithm for joint Doppler-delay estimation, enabling accurate recovery of all target parameters (angles, distances, velocities).

The implementation allows for flexible configuration of system parameters and scenario complexity.

## Quick start

1. Download the [source repository](https://github.com/zhaoliangbin42/UplinkSensing_mmWave), or clone it:

   ```bash
   git clone https://github.com/zhaoliangbin42/UplinkSensing_mmWave.git
   ```

2. Open the repository folder in MATLAB and make it the current folder. Start with the supplied settings so that you have a reference result before changing the scenario.
3. Check the target counts, noise setting, and beamforming choice in `Main.m`. Array and signal parameters are in `Params.m`.
4. Run `Main.m`. Inspect the AoA spectrum, beam pattern, and Doppler–delay spectrum described below.

The simulation starts from a scene containing static and dynamic paths. It estimates angles of arrival, applies a beamforming strategy, and then uses AB2FM for joint Doppler–delay estimation. Keep the configured target parameters alongside the plots when comparing the estimates.

## Parameters

Basic parameters are defined in `Main.m`
```matlab
Ls            = 2;              % Number of static paths
Ld            = 3;              % Number of dynamic paths
L             = Ld + Ls;        % Total number of paths
EbN0_dB       = 10;             % Signal to noise ratio in dB
BF_type       = 'SINR';         % Beamforming type: 'SINR', 'NULL', 'BART', 'HYBD'
```

Advanced parameters are defined in `Params.m`
```matlab
Nr       = 24;     % Number of antennas
Snap_AoA = 50;     % Number of snapshots for Angle of Arrival estimation
Snap_DD  = 10;     % Number of snapshots for Doppler-delay estimation
K        = 32;     % Number of subcarriers
M        = 32;     % Length of each frame (symbols per frame)
Tm       = 1024;   % Interval between two frames (in samples)
fc       = 26e9;   % Carrier frequency, 26 GHz (mmWave band)
D_f      = 100e6 / K;  % Subcarrier spacing (Hz)
Ts       = 1 / D_f;    % Sampling interval (s), equal to symbol duration
c        = 3e8;    % Speed of light (m/s)
```

Note that `L` should be less than `Nr` and `K/2`.

### What the parameters control

| Parameter | Role |
| --- | --- |
| `Ls`, `Ld` | Number of static and dynamic paths in the simulated scene. |
| `L` | Total path count, calculated as `Ls + Ld`. |
| `EbN0_dB` | Noise-level setting used by the simulation. |
| `BF_type` | Beamforming choice: `BART` for Bartlett, `NULL` for null-space, `SINR` for SINR optimization, or `HYBD` for the hybrid approach. |
| `Nr` | Number of antennas. |
| `Snap_AoA`, `Snap_DD` | Snapshot counts used for AoA estimation and Doppler–delay estimation, respectively. |
| `K`, `M` | Number of subcarriers and number of symbols in a frame. |
| `Tm` | Interval between frames, measured in samples. |
| `fc` | Carrier frequency, in Hz. |
| `D_f` | Subcarrier spacing; the example calculates it as `100e6 / K`. |
| `Ts` | Sampling interval; the example sets it to `1 / D_f`. |
| `c` | Propagation speed used in the calculation. |

When changing `Ls` or `Ld`, update the resulting `L` and keep the stated constraints `L < Nr` and `L < K/2`. If you change `K`, also check the dependent `D_f` and `Ts` values. To compare beamforming choices, keep the other scenario and signal settings consistent.

## Result Visualization

### MUSIC Spectrum for AoA Estimation
Inspect the AoA spectrum to locate angular peaks and compare them with the angles assigned to the simulated targets.

![AoA Spectrum](index.assets/MUSIC_AoA.svg)

### Beam Pattern
Use the beam pattern to inspect the response across angles for the selected beamforming strategy.

![Beamforming Pattern](index.assets/BF_Pattern.svg)

### 2D-MUSIC Spectrum for Doppler-Delay Estimation
Inspect peaks in the two-dimensional spectrum to compare the estimated Doppler and delay with the simulated target parameters.

![Doppler-Delay Spectrum](index.assets/AB2FM.svg)

## Citation

If you use this code in your research, please cite our paper:

```bibtex
@ARTICLE{Zhao2025HighResolution,
  author={Zhao, Liangbin and Ni, Zhitong and Feng, Yimeng and Li, Jianguo and Bu, Xiangyuan and Andrew Zhang, J.},
  journal={IEEE Transactions on Communications}, 
  title={High-Resolution Uplink Sensing in Millimeter-Wave ISAC Systems}, 
  year={2025},
  volume={73},
  number={11},
  pages={12680-12695},
  doi={10.1109/TCOMM.2025.3585582}}
```
