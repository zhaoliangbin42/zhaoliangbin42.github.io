---
title: "Passive Sensing for Multiple Vehicles in Bi-static ISAC Systems"
date: 2025-09-30
image: "index.assets/banner.png"
author: "Liangbin"
math: true
translationKey: "code-swip_music"
summary: "Simulation for paper \"Passive Sensing for Multiple Vehicles in Bi-static ISAC Systems\", accepted by VTC-2025 Spring"
updated_date: 2025-09-30
paper_url: "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=11174283"
github_url: "https://github.com/zhaoliangbin42/VTC2025-SWIP-MUSIC"

---

The examples use MATLAB 2025a. The code is available under the [MIT license](https://opensource.org/licenses/MIT).

## Introduction

This repository provides a demonstrative implementation of the algorithms presented in the paper **"Passive Sensing for Multiple Vehicles in Bi-static ISAC Systems"** accepted by VTC 2025. The code simulates a bi-static Integrated Sensing and Communication (ISAC) system for passive sensing of multiple vehicles.

Key features of this implementation include:
1. **FBS (Forward-Backward Smoothing) algorithm** for snapshot augmentation.
2. **SWIP-MUSIC algorithm** combining periodogram and MUSIC methods for robust time offset estimation.
3. **Joint Doppler-delay estimation** using periodogram-based algorithms for comprehensive vehicle parameter recovery.
4. **Comprehensive visualization** of estimation results and algorithm performance.

## Quick Start

Simply run the `main.m`.

All parameters are configured in `params.m` and will be loaded automatically.

### First run

1. Download the [source repository](https://github.com/zhaoliangbin42/VTC2025-SWIP-MUSIC), or clone it:

   ```bash
   git clone https://github.com/zhaoliangbin42/VTC2025-SWIP-MUSIC.git
   ```

2. Open the repository root in MATLAB and make it the current folder. Keep `main.m`, `params.m`, and `Funcs/` in their supplied directory structure.
3. Run `main.m` with the supplied parameters. Use this result as a reference before editing `params.m`.
4. Change the desired settings in `params.m`, rerun `main.m`, and compare the estimation plots. Keep a record of the parameter changes when comparing runs.

### Simulation stages

The implementation includes signal generation with timing offset and carrier-frequency offset, forward-backward smoothing for snapshot augmentation, SWIP-MUSIC for time-offset estimation, and periodogram-based joint Doppler–delay estimation. The following directory listing identifies the corresponding files so you can follow the implementation from the main script.

## Repository Structure

```txt
├── main.m                      % Main simulation script
├── params.m                    % System parameters configuration
├── Funcs/                      % Algorithm implementations
│   ├── Gen_delays_with_gap.m   % Generate delays with minimum separation
│   ├── Gen_received_signal.m   % Signal generation with TO/CFO
│   ├── SWIP_MUSIC.m           % SWIP-MUSIC algorithm implementation
│   └── Periodogram_DD.m       % Joint Doppler-delay estimation
├── Presentation-Latex/         % Conference presentation materials
│   ├── VTC-2025-Liangbin.tex  % LaTeX source
│   ├── VTC-2025-Liangbin.pdf  % Compiled presentation
│   └── figures/               % Presentation figures
└── README.md                   % This file
```

## Simulation Results

### SWIP-MUSIC time-offset estimation

Use this plot to examine the time-offset estimate produced by SWIP-MUSIC and compare it with the simulated setting.

![SWIP-MUSIC](index.assets/swip-music.svg)

### Joint Doppler–delay estimation

The periodogram result shows the joint estimation surface. Compare its peaks with the Doppler and delay parameters assigned to the vehicles.

![Periodogram](index.assets/periodogram.svg)

## Presentation Materials

We have also open-sourced our conference presentation materials in the `Presentation-Latex/` directory. The presentation is built using the open-source [mtheme](https://github.com/matze/mtheme) template, and we express our gratitude to the template developers. We have made certain modifications to the original theme and are happy to share our customized version with the community. The source code is available for those who want to quickly get started with similar presentations. 

We have adopted the [Nord theme](https://www.nordtheme.com/) color scheme for an aesthetically pleasing visual experience. 

**Compile**: `xelatex -> xelatex`

Open `Presentation-Latex/` as the working directory and compile the presentation source twice:

```bash
xelatex VTC-2025-Liangbin.tex
xelatex VTC-2025-Liangbin.tex
```

If you find it useful, please consider giving us a star ⭐!

## Acknowledgments

- Conference presentation template: [mtheme](https://github.com/matze/mtheme)
- Color scheme inspiration: [Nord theme](https://www.nordtheme.com/)

## Citation

If you use this code in your research, please cite our paper:

```bibtex
@INPROCEEDINGS{Zhao2025PassiveSensing,
  author={Zhao, Liangbin and Feng, Yimeng and Ni, Zhitong and Bu, Xiangyuan},
  booktitle={2025 IEEE 101st Vehicular Technology Conference (VTC2025-Spring)}, 
  title={Passive Sensing for Multiple Vehicles in Bi-Static ISAC Systems}, 
  year={2025},
  volume={},
  number={},
  pages={1-6},
  doi={10.1109/VTC2025-Spring65109.2025.11174283}}
```

## License

For code and reuse information, see the [project repository](https://github.com/zhaoliangbin42/VTC2025-SWIP-MUSIC). Please cite the paper when using its research results.

---

**Note**: If you use our code or algorithms in your research, please acknowledge our work by citing the paper and mentioning this repository.
