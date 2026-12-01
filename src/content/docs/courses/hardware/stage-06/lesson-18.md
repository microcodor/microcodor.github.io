---
title: "第 18 课　把生产文件交给一个没见过设计的人"
sidebar:
  order: 18
---

## 教程

按板厂能力设置最小线宽、间距、孔径、铜到板边距离。跑 DRC，导出 Gerber、钻孔文件、BOM、贴片坐标和装配图。用独立 Gerber 查看器重新打开导出物，逐层检查封闭板框、阻焊开窗、通孔和丝印可读性。

## 视频导学

对照演示的导出文件，核对自己的板框、铜层和物料清单。 [观看视频 · DigiKey · 导出 Gerber 与 BOM](https://www.digikey.com/en/videos/d/digi-key-electronics/kicad-90-getting-started-part-7-images-gerber-files-and-bom-digikey)

## 实操步骤

1. 将板厂限制录入设计规则，检查未布线网络和所有 DRC 例外。
2. 从同一版本导出 Gerber、钻孔、装配图、BOM 和坐标文件。
3. 重新加载导出物，逐层打开铜、阻焊和板框；请同伴核尺寸、极性和装配面。

## 验收与记录

让同伴仅靠发布包确认板尺寸、层数、第一脚方向、正反面和不装件。给制造包编号，同时保留 KiCad 源文件和工具版本。任何有理由接受的 DRC 豁免都写明位置及理由。[KiCad PCB Editor · 制造输出与设计规则](https://docs.kicad.org/9.0/en/pcbnew/pcbnew.html)
