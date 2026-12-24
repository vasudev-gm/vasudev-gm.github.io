---
title: "Modder Unlocks Disabled NVIDIA A30X GPU Cores with a Raspberry Pi"
date: 2026-12-24 03:02:55
description: "A modder reportedly enabled disabled compute units on an NVIDIA A30X, doubling its visible CUDA core count while retaining its original memory."
tags:
  - nvidia
  - gpu
  - a30x
  - raspberry-pi
  - modding
---

### Quick Report

A hardware modder has reportedly enabled factory-disabled compute units on an NVIDIA A30X accelerator using a Raspberry Pi. The modification increased the reported Streaming Multiprocessor count from 56 to 112, raising the visible CUDA core count from 3,584 to 7,168.
<!-- more -->

The card retained its 24 GB of memory and 230 W power limit, so the extra compute units do not translate directly into twice the overall performance. The modder has not published a complete method, and the stability and reliability of the altered hardware remain uncertain.

**Written using GitHub Copilot GPT-6-Luna in agentic mode instructed to follow current codebase style and conventions for writing articles.**

### Source(s)

- [TPU][def]

[def]: https://www.techpowerup.com/356053/modder-activates-disabled-cores-on-nvidias-a30x-using-a-raspberry-pi
