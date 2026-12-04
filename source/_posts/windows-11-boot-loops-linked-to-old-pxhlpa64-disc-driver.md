---
title: "Windows 11 Boot Loops Linked to Old PxHlpa64 Disc Driver"
date: 2026-12-05 01:19:10
description: "Microsoft traced Windows 11 boot loops to old PxHlpa64.sys versions used by legacy disc-burning software and enabled VBS combinations."
tags:
  - microsoft
  - windows-11
  - boot
  - driver
  - disc-burning
---

### Quick Report

Microsoft has linked recent Windows 11 boot failures to PxHlpa64.sys, an old disc-burning driver distributed with Adobe Photoshop Elements 9 and older Roxio, Corel, and Sonic software. Versions 3.1.16 and older can trigger repeated restarts, stuck Windows logos, or Automatic Repair screens.
<!-- more -->

The issue affects Windows 11 24H2, 25H2, 26H1, and 26H2 when the old driver is combined with Memory Integrity and Virtualization-based Security. Microsoft says 3.1.17 and newer are unaffected, and users can check C:\Windows\System32\drivers or rename the old driver from Windows Recovery Environment if recovery is needed.

**Written using GitHub Copilot GPT-6 Luna in agentic mode instructed to follow current codebase style and conventions for writing articles.**

### Source(s)

- [TPU][def]

[def]: https://www.techpowerup.com/355470/microsoft-traces-windows-11-boot-failures-to-an-outdated-disc-burning-driver
