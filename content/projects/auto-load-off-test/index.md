---
title: "Auto-Load-off-Test"
summary: "The Python/Tkinter frequency-response test program I wrote as the sole developer during my 2025 Intalight internship, open-sourced with the company's permission."
tags: ["Python", "Test Automation", "PyVISA", "SCPI", "Tkinter", "Data Logging"]
weight: 20
---

## Overview

At Intalight, an ophthalmic-imaging company, the hardware team often set up frequency-response measurements on an arbitrary waveform generator (AWG) and an oscilloscope by editing Python scripts by hand. During my internship, from July to September 2025, I was the sole developer of a program written to replace that step.

The program as I wrote it during the internship is tag [`v0.1.0`](https://github.com/lishehao/auto-load-off-test/tree/v0.1.0) of the public repository, open-sourced with the company's permission.

## What it does

- **One program instead of edited scripts.** I asked the colleagues who ran the measurements what took their time, and had the program handle configuration, units, and output formats.
- **The generator that stopped quietly.** The computed power swung oddly at high frequencies. I replugged cables and swapped boards before reading my log beside the instruments: asked for more than its maximum frequency, the generator quietly stopped there and returned no error. So the program reads back four settings, warns when one is off, and ends the sweep if the frequency is wrong.
- **Check what the instruments actually did.** The values the program set on the instruments often came back slightly different. After setting the generator's frequency and amplitude and the oscilloscope's range and offset, the program queries them back, continues with what the instruments report, and warns the operator when a value is out of tolerance.
- **Structure.** Device, channel, and test abstractions. Threads, a queue, and a stop event coordinate acquisition with parts of the window's state; Start stays disabled while a test runs.
- **Outputs.** MAT, TXT, and CSV files with gain and dB plots, in formats standardized with the operators' feedback.
- **Use.** After test engineers at the company had tested it on real instruments, engineers in its systems group used it.

I wrote it myself, 3,100+ lines, except for part of the instrument-driver file (`equips.py`), which came from others.

## Tech Stack

- Python
- Tkinter
- PyVISA
- SCPI
- MAT / TXT / CSV export

## Links

- Internship version: [github.com/lishehao/auto-load-off-test, tag v0.1.0](https://github.com/lishehao/auto-load-off-test/tree/v0.1.0)
