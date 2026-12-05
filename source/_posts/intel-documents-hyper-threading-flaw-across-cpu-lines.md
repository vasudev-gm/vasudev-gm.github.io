---
title: "Intel Documents Hyper-Threading Flaw Across Multiple CPU Lines"
date: 2026-12-06 02:28:26
description: "Intel documents delayed instruction execution on several Hyper-Threading CPUs; affected entries list no silicon fix, though BIOS mitigation may be possible."
tags:
  - intel
  - hyper-threading
  - cpu
  - raptor-lake
  - xeon
---

### Quick Report

Intel has documented a Hyper-Threading issue affecting multiple 13th- and 14th-generation Core products, non-Ultra Core Series 1 and 2 chips, Xeon E-2400, and Xeon 6300 processors. Under certain microarchitectural conditions, one logical thread may experience delayed instruction execution when its sibling thread runs long-latency instructions.
<!-- more -->

Intel says system software may not behave as expected, but does not specify which workloads are affected or how often. The affected entries are marked "No Fix," meaning no silicon fix is planned; Intel notes a BIOS mitigation may be possible. The issue only occurs with Hyper-Threading enabled, but Intel has not listed disabling it as an official workaround.

**Written using GitHub Copilot GPT-6-Luna in agentic mode instructed to follow current codebase style and conventions for writing articles.**

### Source(s)

- [TPU][def]

[def]: https://www.techpowerup.com/355512/intel-confirms-hyper-threading-flaw-across-multiple-cpu-generations-no-fix-planned
