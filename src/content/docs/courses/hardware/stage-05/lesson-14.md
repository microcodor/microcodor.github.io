---
title: "第 14 课　读懂两张真实参考设计"
sidebar:
  order: 14
---

## 教程

先读乐鑫开发板，把供电、使能、下载、串口和主控五部分用不同颜色圈出。再读 Raspberry Pi 的 RP2040 最小系统案例，比较外部 Flash、时钟和调试接口。特别注意两种设计的集成层次，模组内部已经包含的器件要以所选模组手册为准。

## 视频导学

跟随网络标号和器件编号，练习跨页追踪信号。 [观看视频 · DigiKey · 用 KiCad 绘制原理图](https://www.digikey.com/en/videos/d/digi-key-electronics/kicad-9-0-getting-started-part-2-schematic-layout-digikey)

## 实操步骤

1. 下载与板卡版本匹配的原理图，给供电、复位、时钟、下载和调试接口分色。
2. 在两份设计上各追踪一条完整信号，核对芯片、模组和连接器三层边界。
3. 选一处差异查手册，写出照用条件；把自己的选择标到环境板草图上。

## 验收与记录

一份带来源与版本号的带注释原理图，以及三行设计决策，分别说明照用、删去和需要复算的部分。任选一个引脚，从芯片符号一直追到开发板连接器。[乐鑫真实开发板案例](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html) · [Raspberry Pi《Hardware design with RP2040》](https://pip-assets.raspberrypi.com/categories/814-rp2040/documents/RP-008279-DS-1-hardware-design-with-rp2040.pdf)
