---
name: Fly MHW
order: 7
status: prototype
dates: Sep 2026 – Present
summary: A mixture-of-experts network learning to play Monster Hunter World across monsters and weapons, trained with imitation and reinforcement learning.
tags:
  - Python
  - RL
  - IL
  - MoE
  - Lua
  - Nix
specs:
  Platform: Monster Hunter World (PC)
  Software: LuaEngine, evdev virtual gamepad
links:
  github: https://github.com/Tmino1/fly-mhw
---

An experiment in designing a neural network that can play Monster Hunter World against multiple monsters using multiple weapons. It uses mixture-of-experts layers so it can generalize across monsters and weapons, with the goal of learning to fight a new monster as quickly as possible. I plan to train it with a combination of imitation learning and reinforcement learning.
