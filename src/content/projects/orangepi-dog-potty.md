---
publication: 'published'
title: 'Dog Potty Monitor'
date: '2026-11-24'
link: 'https://github.com/LGuillermoAngaritaG/orangepi-dog-potty'
tags: ['Computer Vision', 'Edge AI', 'Home Automation', 'Open Source']
category: 'research'
source_visibility: 'public'
license: 'MIT'
status: 'prototype'
description: 'A camera and an Orange Pi 5 decide after each dog visit whether the patio floor is clean, rinse it when it is, and alert the phone when it is not. Runs fully local on the NPU.'
skip: false
display_order: 6
image: 'projects/orangepi-dog-potty.png'
image_alt: 'Architecture diagram of the dog potty monitor on an Orange Pi 5.'
image_fit: 'contain'
---

A camera and an Orange Pi 5 decide after each dog visit whether the patio floor is clean, rinse it when it is, and alert the phone when it is not.

[View source](https://github.com/LGuillermoAngaritaG/orangepi-dog-potty)

## How it works

Frigate detects the dog on the board's NPU and Home Assistant runs the flow. After the dog leaves, a small Python service photographs the floor and classifies it as clean or poop. A clean floor gets a 30-second rinse, but only when nothing moves in view. When the model is not sure, the phone asks "Clean or Poop?", and every answer becomes a labeled training photo for the next model.

## Access and source

Research & experiments. Open source · MIT.

Everything runs locally on the Pi in Docker. Camera photos never leave the device.
