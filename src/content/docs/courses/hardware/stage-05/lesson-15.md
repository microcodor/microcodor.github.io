---
title: "第 15 课　原理图、封装与 BOM 同时冻结"
sidebar:
  order: 15
---

## 教程

在 KiCad 画出采用 ESP32 模组的环境板。为每个接口标电压域、引脚序号和方向，为电源、复位、总线和地留测试点。BOM 写到确切料号，附关键额定值、封装、装配数量和可替代条件。按数据手册尺寸图核连接器方向和焊盘编号；用 1∶1 打印件比实物。

## 视频导学

边看边核对符号、电源连接和网络名，再检查自己设计中的封装。 [观看视频 · DigiKey · KiCad 原理图设计](https://www.digikey.com/en/videos/d/digi-key-electronics/kicad-9-0-getting-started-part-2-schematic-layout-digikey)

## 实操步骤

1. 画出供电、主控、传感器和接口，写清网名、电压域、测试点与器件料号。
2. 核封装尺寸、第一脚和连接器朝向；将 1∶1 打印件与实物对齐。
3. 运行 ERC，逐项修正或说明；请另一人按图找到电源入口、下载脚和总线。

## 验收与记录

跑 ERC，解释每一项豁免。交给另一人只看图回答三个问题：哪里送电、怎样进下载模式、传感器读数异常先探哪里。把对方找不到的信息补回图纸。[KiCad 中文入门 · 原理图与电气规则检查](https://docs.kicad.org/9.0/zh/getting_started_in_kicad/getting_started_in_kicad.html)
