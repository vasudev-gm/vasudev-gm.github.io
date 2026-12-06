---
title: "DAISY 1.2 Converts Windows Games for Apple Silicon Macs"
date: 2026-12-07 02:43:09
description: "DAISY 1.2 ahead-of-time converts 32-bit and 64-bit Windows executables into arm64 macOS apps with Direct3D-to-Metal support."
tags:
  - apple-silicon
  - macos
  - windows
  - gaming
  - daisy
---

### Quick Report

DAISY 1.2 rewrites Windows executables ahead of time into native arm64 macOS applications. The free tool converts Direct3D calls through Apple\'s Metal API and now adds OpenGL and several DirectDraw variants.
<!-- more -->

Notebookcheck tested Chocolate Doom and Freedoom on an M1 Pro Mac, successfully converting and playing the 64-bit Windows builds. Kernel-level anti-cheat and Steam DRM games cannot be converted, macOS 12 or newer is required, and users must approve the converted app manually in Privacy & Security.

**Written using GitHub Copilot MAI-Code-2-Flash in agentic mode instructed to follow current codebase style and conventions for writing articles.**

### Source(s)

- [TPU][def]

[def]: https://www.techpowerup.com/355531/windows-games-can-now-run-natively-on-apple-silicon-through-daisy-1-2
