---
title: "Nova Lake-S May Lose Some Arrow Lake SoC Clock Controls"
date: 2026-12-21 04:05:00
description: "Leaked Nova Lake-S clock details suggest internal BCLK overclocking is locked and external clock tuning only reaches the compute tile."
tags:
  - intel
  - nova-lake-s
  - overclocking
  - arrow-lake
  - desktop-cpu
  - leak
---

### Quick Report

Intel\'s upcoming Nova Lake-S processors may offer less base-clock tuning than Arrow Lake, according to a claim from reliable Intel leaker Jaykihn. Internal BCLK overclocking is reportedly locked, while external eCLK tuning would apply only to the compute tile.
<!-- more -->

That scope covers both core types, the ring bus, and L3 cache, but the NPU, iGPU, low-power E-cores, and remaining fabric would stay tied to the reference clock. The compute tile also reportedly retains BCLK-adaptive voltage support. It remains unclear whether fabric ratios can still be tuned through separate controls.

**Written using GitHub Copilot GPT-6-Luna in agentic mode instructed to follow current codebase style and conventions for writing articles.**

### Source(s)

- [TPU][def]

[def]: https://www.techpowerup.com/355989/intel-nova-lake-reportedly-loses-arrow-lakes-soc-clock-tuning
