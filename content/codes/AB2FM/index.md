---
title: "High-Resolution Uplink Sensing in Millimeter-Wave ISAC Systems"
date: 2025-11-16
image: "index.assets/banner.png"
author: "Liangbin"
math: true
translationKey: "code-ab2fm"
summary: "论文《High-Resolution Uplink Sensing in Millimeter-Wave ISAC Systems》的仿真代码与实现说明。"
updated_date: 2025-11-16
paper_url: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11071294"
github_url: "https://github.com/zhaoliangbin42/UplinkSensing_mmWave"
---

示例环境为 MATLAB 2025a。代码采用 [MIT 许可](https://opensource.org/licenses/MIT)。

## 简介

本仓库提供论文 ["High-Resolution Uplink Sensing in Millimeter-Wave ISAC Systems"](https://arxiv.org/abs/2503.10107) 中算法的演示实现。代码仿真了一个基于毫米波混合阵列的上行感知框架，用于高精度目标参数估计。

仿真生成一个包含 $L_s$ 个静态目标和 $L_d$ 个动态目标的场景，各目标具有不同的距离、速度和到达角（AoA）。系统首先进行高分辨率到达角估计，再使用基于到达角的二维 FFT-MUSIC（AB2FM）算法估计目标参数。

本实现包含以下主要功能：
1. 采用基于频域平滑的 MUSIC 算法进行**高分辨率到达角估计**。
2. **视距（LoS）路径检测**。
3. **多种波束形成策略**，包括 Bartlett 波束形成器、零空间方法、SINR 优化方法和混合方法。
4. 使用**基于到达角的二维 FFT-MUSIC（AB2FM）算法**进行多普勒—时延联合估计，精确恢复目标的角度、距离和速度等参数。

本实现支持灵活配置系统参数与场景复杂度。

## 快速开始

1. 下载[源代码仓库](https://github.com/zhaoliangbin42/UplinkSensing_mmWave)，或通过 Git 克隆：

   ```bash
   git clone https://github.com/zhaoliangbin42/UplinkSensing_mmWave.git
   ```

2. 在 MATLAB 中打开仓库文件夹，将其设为当前工作目录。第一次运行先保留示例设置，得到一组可供后续比较的结果。
3. 检查 `Main.m` 中的目标数量、噪声设置和波束形成方式；阵列及信号参数在 `Params.m` 中配置。
4. 运行 `Main.m`，依次查看到达角估计谱、波束方向图和多普勒—时延估计谱。

仿真从包含静态路径和动态路径的场景出发，先估计到达角，再进行波束形成，最后通过 AB2FM 完成多普勒—时延联合估计。比较结果时，可以将场景中设定的目标参数与各张图对应起来查看。

## 参数设置

基本参数在 `Main.m` 中定义：
```matlab
Ls            = 2;              % Number of static paths
Ld            = 3;              % Number of dynamic paths
L             = Ld + Ls;        % Total number of paths
EbN0_dB       = 10;             % Signal to noise ratio in dB
BF_type       = 'SINR';         % Beamforming type: 'SINR', 'NULL', 'BART', 'HYBD'
```

高级参数在 `Params.m` 中定义：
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

注意，`L` 应小于 `Nr` 和 `K/2`。

### 参数分别控制什么

| 参数 | 作用 |
| --- | --- |
| `Ls`、`Ld` | 仿真场景中的静态路径数与动态路径数。 |
| `L` | 总路径数，由 `Ls + Ld` 得到。 |
| `EbN0_dB` | 仿真采用的噪声水平设置。 |
| `BF_type` | 波束形成方式：`BART` 为 Bartlett，`NULL` 为零空间方法，`SINR` 为 SINR 优化方法，`HYBD` 为混合方法。 |
| `Nr` | 天线数量。 |
| `Snap_AoA`、`Snap_DD` | 分别用于到达角估计和多普勒—时延估计的快拍数。 |
| `K`、`M` | 子载波数和每帧的符号数。 |
| `Tm` | 帧间隔，以采样点计。 |
| `fc` | 载波频率，单位为 Hz。 |
| `D_f` | 子载波间隔，示例中按 `100e6 / K` 计算。 |
| `Ts` | 采样间隔，示例中设为 `1 / D_f`。 |
| `c` | 计算中使用的传播速度。 |

修改 `Ls` 或 `Ld` 后，需要同时检查得到的 `L`，并保持原说明中的约束：`L < Nr` 且 `L < K/2`。修改 `K` 时，也要检查由它决定的 `D_f` 和 `Ts`。比较不同波束形成方式时，应保持其他场景和信号设置一致。

## 结果可视化

### 用于到达角估计的 MUSIC 谱
查看到达角估计谱中的角度峰值，并与仿真场景中设置的目标角度对照。

![AoA Spectrum](index.assets/MUSIC_AoA.svg)

### 波束方向图
波束方向图用于查看所选波束形成策略在不同角度上的响应。

![Beamforming Pattern](index.assets/BF_Pattern.svg)

### 用于多普勒—时延估计的二维 MUSIC 谱
二维谱用于观察多普勒和时延方向上的峰值位置，并与场景中的目标参数比较。

![Doppler-Delay Spectrum](index.assets/AB2FM.svg)

## 引用

如果在研究中使用这些代码，请引用我们的论文：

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

