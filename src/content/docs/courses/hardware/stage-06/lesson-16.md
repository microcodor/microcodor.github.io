---
title: "第 16 课　先摆会影响测量的器件"
sidebar:
  order: 16
---

## 教程

先放固定的接口、安装孔和模组天线，再画电源电流路径，最后决定传感器位置。温湿度传感器靠近稳压器时，测到的可能是板温。做两版摆件截图，用箭头标热源、气流、天线净空和插拔空间。净空尺寸按所选模组的手册和参考设计逐项确认。

## 视频导学

留意器件移动如何改变飞线，再比较自己的两版摆件。 [观看视频 · DigiKey · 第一块 PCB 的布局](https://www.digikey.com/en/videos/d/digi-key-electronics/kicad-9-0-getting-started-part-6-laying-out-your-first-pcb-digikey)

## 实操步骤

1. 放板框、孔位、端口和天线禁布区，用外壳尺寸检查插拔空间。
2. 摆两版传感器和稳压器位置，标出热源、气流、去耦回路与回流平面。
3. 选择一版，保存对比截图并记录一个打样后要实测的温差或连接指标。

## 验收与记录

一张有尺寸的布局评审图，解释为什么某个连接器转了方向，为什么某颗电容必须靠近引脚。比较两层和四层方案的回流条件与打样成本。[乐鑫 ESP32-S3 PCB 布局指南](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/pcb-layout-design.html)
