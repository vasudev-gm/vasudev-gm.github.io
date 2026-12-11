---
title: "AMD RDNA 5 May Drop Infinity Cache as Cache Design Changes"
date: 2026-12-11 20:55:15
description: "Linux patches suggest RDNA 5 may remove Infinity Cache while expanding L2, scalar registers, and local data share."
tags:
  - amd
  - rdna-5
  - gpu
  - infinity-cache
  - linux
---

### Quick Report

Linux patches submitted for AMD RDNA 5 hint at a substantial cache redesign, including the possible removal of Infinity Cache. The early code no longer shows the Memory Attached Last Level Cache (MALL) associated with Infinity Cache, while treating L2 as the fast last-level cache; AMD has not confirmed that the cache is gone.
<!-- more -->

The same patches double scalar general-purpose registers from 16 to 32 and increase local data share from 64 KB to 96 KB per compute unit, with the workgroup-processor maximum rising from 128 KB to 192 KB. These changes could benefit compute workloads, but the code is preliminary; RDNA 5 is expected to serve both gaming and data-center products.

**Written using GitHub Copilot GPT-6-Luna in agentic mode instructed to follow current codebase style and conventions for writing articles.**

### Source(s)

- [TPU][def]

[def]: https://www.techpowerup.com/355687/amds-rdna-5-changes-cache-structure-no-more-infinity-cache
