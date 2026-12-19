---
publication: 'published'
title: 'Orchestra Lite for Herdr'
date: '2026-11-24'
link: 'https://github.com/LGuillermoAngaritaG/herdr-orchestra-lite'
tags: ['Agents', 'Multi-Agent Orchestration', 'Developer Tools', 'Open Source']
category: 'developer-tool'
source_visibility: 'public'
license: null
status: 'prototype'
description: 'A Herdr panel that runs a small team of coding agents: an orchestrator splits one goal into tasks, workers do them in parallel git worktrees, and a reviewer checks the work.'
skip: false
display_order: 11
---

A Herdr panel that runs a small team of coding agents: an orchestrator splits one goal into tasks, workers do them in parallel git worktrees, and a reviewer checks the work.

[View source](https://github.com/LGuillermoAngaritaG/herdr-orchestra-lite)

## How it works

Each role can run Claude Code or Pi, and Pi can use local models through Ollama, LM Studio or vLLM. The orchestrator plans, shows the plan before any worker changes files, runs at most three workers at a time and never edits code itself. The result is a branch to review and merge.

## Access and source

Developer tool. Public source · license unspecified. macOS.
