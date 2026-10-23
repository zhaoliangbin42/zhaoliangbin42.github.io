---
title: "Passive Sensing for Multiple Vehicles in Bi-static ISAC Systems"
date: 2025-09-30
image: "index.assets/banner.png"
author: "Liangbin"
math: true
translationKey: "code-swip_music"
summary: "VTC 2025 Spring 论文《Passive Sensing for Multiple Vehicles in Bi-static ISAC Systems》的仿真代码与实现说明。"
updated_date: 2025-09-30
paper_url: "https://ieeexplore.ieee.org/stamp/stamp.jsp?arnumber=11174283"
github_url: "https://github.com/zhaoliangbin42/VTC2025-SWIP-MUSIC"

---

示例环境为 MATLAB 2025a。代码采用 [MIT 许可](https://opensource.org/licenses/MIT)。

## 简介

本仓库提供 VTC 2025 接收论文 **"Passive Sensing for Multiple Vehicles in Bi-static ISAC Systems"** 中算法的演示实现。代码仿真了一个双基地通信感知一体化（ISAC）系统，用于多车辆被动感知。

本实现包含以下主要功能：
1. 使用 **FBS（前后向平滑）算法**进行快拍扩增。
2. **SWIP-MUSIC 算法**结合周期图与 MUSIC 方法，实现稳健的时偏估计。
3. 采用基于周期图的算法进行**多普勒—时延联合估计**，恢复车辆参数。
4. 对估计结果与算法性能进行**完整可视化**。

## 快速开始

运行 `main.m` 即可开始仿真。

所有参数均在 `params.m` 中配置，运行时会自动加载。

### 第一次运行

1. 下载[源代码仓库](https://github.com/zhaoliangbin42/VTC2025-SWIP-MUSIC)，或通过 Git 克隆：

   ```bash
   git clone https://github.com/zhaoliangbin42/VTC2025-SWIP-MUSIC.git
   ```

2. 在 MATLAB 中打开仓库根目录，并将其设为当前工作目录。保持 `main.m`、`params.m` 与 `Funcs/` 的原有目录关系。
3. 使用示例参数运行 `main.m`，先得到一组基准结果，再修改 `params.m`。
4. 在 `params.m` 中调整需要比较的设置，重新运行 `main.m` 并查看估计结果。比较不同运行结果时，记录各次修改了哪些参数。

### 仿真包含哪些阶段

实现包含带有时偏和载波频偏的信号生成、用于快拍扩增的前后向平滑、SWIP-MUSIC 时偏估计，以及基于周期图的多普勒—时延联合估计。下面保留了对应的文件结构，便于从主脚本继续查看各部分实现。

## 仓库结构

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

## 仿真结果

### SWIP-MUSIC 时偏估计

这张图用于查看 SWIP-MUSIC 的时偏估计结果，并与仿真中设置的时偏进行比较。

![SWIP-MUSIC](index.assets/swip-music.svg)

### 多普勒—时延联合估计

周期图结果展示了联合估计谱，可以将谱峰位置与场景中各车辆对应的多普勒、时延参数对照。

![Periodogram](index.assets/periodogram.svg)

## 会议演示材料

我们还在 `Presentation-Latex/` 目录中开源了会议演示材料。演示文稿基于开源的 [mtheme](https://github.com/matze/mtheme) 模板制作，感谢模板开发者的工作。我们对原主题做了一些调整，并将定制版本分享出来，方便需要制作类似演示文稿的读者参考。

演示文稿采用 [Nord theme](https://www.nordtheme.com/) 配色，以获得舒适的视觉效果。

**编译顺序**：`xelatex -> xelatex`

将工作目录切换到 `Presentation-Latex/`，对演示文稿源文件连续编译两次：

```bash
xelatex VTC-2025-Liangbin.tex
xelatex VTC-2025-Liangbin.tex
```

如果这些内容对你有帮助，欢迎在 GitHub 上点一颗 Star ⭐！

## 致谢

- 会议演示模板：[mtheme](https://github.com/matze/mtheme)
- 配色参考：[Nord theme](https://www.nordtheme.com/)

## 引用

如果在研究中使用这些代码，请引用我们的论文：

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

## 许可证

代码与使用说明请查看[项目仓库](https://github.com/zhaoliangbin42/VTC2025-SWIP-MUSIC)。引用研究结果时，请同时引用论文。

---

**说明**：如果在研究中使用我们的代码或算法，请引用论文，并注明本仓库。
