---
title: 专题深造 · 选择一条线做深
---


- **精密模拟**　做一块低频模拟前端，先分配偏置、增益、噪声和漂移误差，再测三个输入点和两个稳定环境条件。作品应包含预算、噪声测量带宽和实测残差。[TI Precision Labs 运放视频](https://www.ti.com/en-us/design-development/educational-resources/video/series/precision-labs/ti-precision-labs-op-amps)
- **电源与热设计**　在低压 Buck 评估板上绘制负载与效率曲线，测轻载和重载纹波、温升及阶跃响应。进阶作业是将评估板结果与自制 PCB 对照，解释损耗和热路径。[TI 降压功率级算例](https://www.ti.com/lit/an/slva477c/slva477c.pdf)
- **高速数字与 EMC**　设计两组走线试片，对比连续参考面和返回路径中断的情况。记录上升时间、线长、探头配置和误差边界。有合适场地与设备后再开展预兼容测试，分别归档台架结果与正式实验室报告。[TI 阻抗匹配演示](https://www.ti.com/en-us/design-development/educational-resources/video/6307564100112) · [ADI 去耦技术](https://www.analog.com/media/en/training-seminars/tutorials/MT-101.pdf)
- **无线硬件**　使用同型号 ESP32 模组、相同固件和固定对端，比较天线周边留空、外壳材料与摆放方向对连接质量的影响。每种姿态重复记录 RSSI、丢包率和距离，报告环境条件。追求天线效率时再学习矢量网络分析仪校准和暗室测量。[乐鑫射频与布局设计指南](https://docs.espressif.com/projects/esp-hardware-design-guidelines/zh_CN/latest/esp32s3/index.html)
- **数字逻辑与 FPGA**　从组合逻辑、寄存器和有限状态机做起。用 HDL 实现 UART 接收器，先在测试平台覆盖背靠背字节、复位和错误停止位，再到开发板实测。提交测试波形、时钟约束、静态时序报告，并说明异步输入如何同步。[HDLBits 串口接收状态机交互练习](https://hdlbits.01xz.net/wiki/Fsm_serial) · [MIT 6.002 第 13、14 讲 · 速度、状态与存储](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/video_galleries/video-lectures/)

**怎样判断已经能独当一面？** 给自己一个陌生需求，独立完成方案取舍、成本估算、设计评审、上电和故障闭环。隔一段时间，把设计和记录交给别人复做。对方能复现你的结果，你也能指出证据尚未覆盖哪些工况，这才是下一次提高难度的起点。
