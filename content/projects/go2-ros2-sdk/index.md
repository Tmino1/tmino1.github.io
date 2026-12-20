---
name: Go2 ROS 2 SDK
order: 3
status: maintained
dates: Sep 2026 – Present
summary: My fork of the Go2 ROS 2 SDK that runs fully onboard, with lidar pipeline fixes and a staged smoke test.
tags:
  - ROS 2
  - Nav2
  - Python
  - Nix
  - LiDAR
specs:
  Platform: Unitree Go2
  Hardware: Onboard Jetson
  Software: ROS 2 Humble, slam_toolbox
links:
  github: https://github.com/Tmino1/go2_ros2_sdk
---

My fork of the open-source ROS 2 SDK for Unitree's Go2 robot dog. It now runs directly on the robot's own onboard computer instead of needing a separate one, using a reproducible Nix setup. I tuned the navigation so the robot moves slowly and carefully, and fixed bugs in the lidar pipeline that were creating phantom obstacles, merging distinct map points together and wasting CPU. A staged smoke test checks every change before it runs on the real robot.
