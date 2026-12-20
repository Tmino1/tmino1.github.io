---
name: VISION-Inspect
order: 2
status: active
dates: Aug 2026 – Present
summary: Autonomous culvert inspection on Spot, using a vision-language model to decide what is worth a closer look.
tags:
  - Python
  - VLM
  - LiDAR
  - Nav2
specs:
  Platform: Boston Dynamics Spot
  Sensors: LiDAR
  Org: DRONESLab
links:
  live:
    href: https://droneslab.github.io/vision/
    label: VISION v1
---

VISION-Inspect is a DRONESLab project for autonomous culvert inspection. Rather than relying on a large labeled dataset of culvert defects, it leverages a vision-language model's generalization to navigate and inspect the culvert environment on its own, deciding what's worth a closer look instead of stopping to take pictures on a fixed schedule.
