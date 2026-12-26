---
title: "Linux 7.5 Patch Speeds Memory Operations on Older AMD CPUs"
date: 2026-12-26 04:34:00
description: "A Linux 7.5 patch removes a debugging call that triggered Safe RET mispredictions on AMD Zen 1 through Zen 4 CPUs."
tags:
  - linux
  - amd
  - zen
  - intel
  - meta
  - kernel
---

### Quick Report

Engineers from Meta and Intel helped remove a Linux debugging check that slowed memory operations on AMD Zen 1 through Zen 4 processors. Meta engineer Kiryl Shutsemau wrote the patch, Intel engineer Dave Hansen suggested the change, and it was merged for Linux 7.5 on December 22.
<!-- more -->

Tests on a Zen 4 system reported 6 percent faster anonymous-memory freeing, 8 percent faster shared-memory freeing, and 5 percent faster memory unmapping. The patch deletes 67 lines of an otherwise harmless check that Linux still called during memory releases; AMD CPUs using the Safe RET mitigation mispredict every return from these calls, while Zen 5 and Zen 6 are unaffected.

**Written using GitHub Copilot MAI-Code-2-Flash in agentic mode instructed to follow current codebase style and conventions for writing articles.**

### Source(s)

- [TPU][def]

[def]: https://www.techpowerup.com/356123/intel-and-meta-engineers-speed-up-older-amd-cpus-on-linux
