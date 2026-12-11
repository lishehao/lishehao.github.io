---
title: "Auto-Load-off-Test"
summary: "2025 年在 Intalight 实习时由我独立开发的 Python/Tkinter 频响测试程序，经公司许可开源。"
tags: ["Python", "Test Automation", "PyVISA", "SCPI", "Tkinter", "Data Logging"]
weight: 20
---

## 概览

Intalight 是一家眼科影像公司。硬件组做频响测量时，常常要手改 Python 脚本来设置任意波形发生器（AWG）和示波器。2025 年 7 月到 9 月实习期间，我是为替代这一步而写的程序的唯一开发者。

我实习时写的这一版是公开仓库里的 tag [`v0.1.0`](https://github.com/lishehao/auto-load-off-test/tree/v0.1.0)，经公司许可开源。

## 它做什么

- **一个程序代替手改脚本。** 我去问做测量的同事时间花在哪里，然后让程序负责配置、单位和结果格式。
- **悄悄停住的信号源。** 算出的功率在高频处莫名其妙地跳。我重插了线、换了板子，最后把日志和仪器放在一起看：信号源被要求超过最高频率时，悄悄停在最高频率，不报任何错。所以程序会读回四项设置，偏了就提示，频率不对就结束扫频。
- **核对仪器实际设成了什么。** 仪器的设定常常和程序发出去的值差一点。设完示波器的量程、偏置和信号源的幅度、频率后，程序把它们读回来，按仪器报告的值继续，超出容差时提示操作员。
- **结构。** 分成设备、通道和测试几层抽象。用线程、队列和 stop event 协调采集和部分界面状态；测试进行中开始按钮一直禁用。
- **输出。** MAT、TXT、CSV 文件，以及增益和 dB 两张图；格式根据操作员的反馈统一。
- **使用。** 公司的测试工程师在仪器上测过之后，系统组的工程师用了它。

除了仪器驱动文件（`equips.py`）里来自别人的部分，这一版由我自己设计和编写，共 3,100 多行。

## 技术栈

- Python
- Tkinter
- PyVISA
- SCPI
- MAT / TXT / CSV 导出

## 链接

- 实习版代码：[github.com/lishehao/auto-load-off-test，tag v0.1.0](https://github.com/lishehao/auto-load-off-test/tree/v0.1.0)
