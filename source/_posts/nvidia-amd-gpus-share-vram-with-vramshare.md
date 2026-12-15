---
title: "VRAMShare Connects NVIDIA and AMD GPU Memory on Linux"
date: 2026-12-16 02:49:50
description: "The open-source VRAMShare project lets NVIDIA and AMD GPUs exchange data directly over PCIe for supported multi-GPU workloads on Linux."
tags:
  - nvidia
  - amd
  - gpu
  - vram
  - linux
  - open-source
---

### Quick Report

An open-source Linux project called VRAMShare lets NVIDIA and AMD graphics cards in one system exchange data directly over PCIe using their video memory. This avoids routing those transfers through system RAM for supported multi-GPU workloads.
<!-- more -->

The project combines a modified NVIDIA communication layer with a small kernel module for AMD GPUs. A reported test using an RTX 3080 and Radeon RX 6800 XT completed an AI training workload 20% faster, though that result is specific to the tested setup. VRAMShare does not combine the cards into one universal memory pool or improve gaming frame rates.

**Written using GitHub Copilot GPT-6-Luna in agentic mode instructed to follow current codebase style and conventions for writing articles.**

### Source(s)

- [TPU][def]

[def]: https://www.techpowerup.com/355812/nvidia-and-amd-graphics-cards-can-now-share-vram-through-an-open-source-tool
