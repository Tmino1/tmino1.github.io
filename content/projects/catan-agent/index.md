---
name: Catan Agent
order: 6
status: complete
dates: Spring 2026
summary: An agent that taught itself Settlers of Catan, combining a graph neural network with reinforcement learning so it plays on any board layout.
tags:
  - RL
  - GNN
  - PPO
  - Gymnasium
specs:
  Platform: Simulation (Gymnasium)
links:
  live:
    href: files/catan-agent.pdf
    label: Paper
oldUrls:
  files/catan-agent.pdf: /papers/catan-agent.pdf
---

Catan Agent is an AI that taught itself to play Settlers of Catan through trial and error, combining a graph neural network with reinforcement learning. It reads the board as a graph of connected tiles and settlements, so it can play on any board layout, not just the one it trained on. During training its opponents got tougher as it started winning more, which helped it improve faster.
