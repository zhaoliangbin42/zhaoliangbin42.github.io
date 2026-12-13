---
title: "分享一些我用到的文生图Prompt资源"
meta_title: "分享一些我用到的文生图Prompt资源"
description: ""
date: 2025-11-30
image: "index.assets/banner.png"
archive_image: "/images/signal/author-at-work.webp"
categories: ["Tips"]
author: "Liangbin"
tags: ["Resources", "LLM", "Prompt"]
reading_summary: "我用 Nano Banana Pro 重画了博客配图，附上实验室和悉尼歌剧院两张图的提示词。"
summary: "年初刚开始写博客的时候，用的GPT5的文生图，那个时候生成出来的还比较单调，正好我博客也因为科研繁忙，搁置了好长一段时间。现在Gemini 3的Nano Banana Pro又上了一个台阶，恰逢我时间稍微宽松点，就想着将之前的图全部换掉，看看Nano Banana能不能胜任此次工作，顺便在这里记录一下我用到的Prompt。大家如果觉得图片好看，也可以试试我这里的Prompt。"
math: false
draft: false

translationKey: "notes-prompt_txt2img"
aliases: ["/writing/prompt_txt2img/"]
---

## 首页

### 悉尼歌剧院人物风景图

版本：Google Gemini 3 Nano Banana Pro

![CleanShot_on_Dia_in_2025_12_01_at_00_03_01](index.assets/CleanShot_on_Dia_in_2025_12_01_at_00_03_01.png)

> 不要换脸，人物脸部稍微卡通化，但要保持高度一致性！整体都需要保持人脸相似度，略微内扣身体，拍摄角度为远处第三人拍摄，典型的日韩视觉自拍风格。简洁干净，进一步凸显人物主体。整体画面清晰度高，最终呈现出精致、时尚、略带的合影效果。要求人物实现无缝融进画面，视觉过渡自然，整体画面光线明亮且均匀，将人物置身于《疯狂动物城》风格的3D动物城市，在我身后是悉尼歌剧院和悉尼港大桥，保留原始图片中的人物，但转换为风格化的拟人化基础设施，8K 画质，比例1:1

### 在实验室做实验的图

版本：Google Gemini 3 Nano Banana Pro

![CleanShot_on_Dia_in_2025_12_01_at_00_04_41](index.assets/CleanShot_on_Dia_in_2025_12_01_at_00_04_41.png)

> 绘制一个3D渲染的图，参考图二的风格。图中有一台示波器以及旁边放着一台电脑，一名博士研究生在示波器前认真做实验。比例16:10

## 笔记页

版本：Google Gemini 3 Nano Banana Pro

本页图标的Prompt为：

> A minimalist 3D render of the logos of OpenAI and Google Gemini, floating directly in the center against the background. The object features a smooth matte plastic texture and is rendered in **beautiful, aesthetically pleasing colors suitable for high-end design**. It is **small scale, appearing tiny relative to the vast frame, leaving enormous amounts of negative space around it**. Soft diffused studio lighting. The background is a luxurious abstract fluid gradient, shades of **[cyan, soft blue, and purple]**, blurred, elegant, tech vibe. ultra-detailed, 8k resolution --ar 1:1 --no background card, platform, podium

## 代码页

版本：Google Gemini 3 Nano Banana Pro

代码页图标的Prompt为：

> 一个展示通信设备的微型立体模型。场景是一条高速公路，公路两侧有绿化，并且公路左右两侧各有一个基站，基站在发射信号。在公路中，有几辆小车在行驶，路上会有测速标志，比较cute。手工软陶造型，摄影棚微距照片，柔和的光线，浅景深，比例16:10

## 推荐项目

我在推荐一个开源项目，我有一些灵感是借鉴里面的：

[Awesome-Nano-Banana-images](https://github.com/PicoTrex/Awesome-Nano-Banana-images)