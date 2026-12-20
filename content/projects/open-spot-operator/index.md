---
name: "Open-Spot: Spot Operator"
order: 1
status: public-alpha
dates: Jun 2026 – Present
summary: Drive Boston Dynamics Spot from a handheld Steam Deck, with an onboard daemon that keeps the lease so a dropped connection never sits the robot down.
tags:
  - Godot 4
  - Python
  - Nix
  - bosdyn-client
specs:
  Platform: Boston Dynamics Spot
  Hardware: Steam Deck, Jetson Orin AGX
  Org: DRONESLab
links:
  github: https://droneslab.github.io/OpenSpot/
---

Spot Operator lets a person drive and control Boston Dynamics' Spot robot dog from a handheld Steam Deck. It's part of open-spot, DRONESLab's open-source toolkit for Spot, and it's the base the lab builds its research on. Normally Spot's lease — the token that says who's allowed to control it — is held by whatever laptop is driving it, so a dropped connection makes Spot sit down defensively. That's fine in a lab, but in the field, sitting down wherever it happens to be can be dangerous. Spot Operator instead runs a daemon on an onboard Jetson that holds the lease locally, so a dropped connection to the operator doesn't force the robot down. The emergency stop still always works.
