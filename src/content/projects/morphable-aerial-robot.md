---
title: "Morphable Aerial Robot"
summary: "Tracking a flight path while the aircraft changes shape and external airflow disturbs its motion."
discipline: "Aerial robotics"
role: "Graduate research assistant"
organization: "Intelligent Robotics and Autonomy Laboratory · University of Michigan"
order: 4
cover: "iral_hardware.webp"
alt: "Three views of the aerial robotics test space, showing the vehicle and obstacles."
caption: "The laboratory setup for studying flight in a changing environment, including obstacle and airflow conditions."
kind: "figure"
video:
  file: morphable-flight.mp4
  poster: morphable-flight-poster.jpg
  caption: "Two camera views of the morphable aerial robot during an indoor flight test."
  width: 1280
  height: 720
figures: [{"file":"iral_trajectory.webp","alt":"Three-dimensional reference and observed flight trajectories with start and end markers.","caption":"A representative trajectory from the project’s public overview. The reference and observed paths can be compared along the same three axes."}]
---

## Flight with changing geometry

A controller that predicts motion from a fixed vehicle model faces a challenge when the aircraft changes shape. Airflow adds a second source of deviation from the planned path.

## My contribution

Working with Professor Vasileios Tzoumas at Michigan, I built Python simulation pipelines for randomized trajectories and perturbations. I connected online model updates with nonlinear control and set up repeatable trajectory tests.

## Validation

I evaluated tracking, robustness and real-time feasibility across the test scenarios. Comparing the observed path with the same reference after each perturbation helped isolate where the tracking error developed. The figure below shows one representative path from the public project overview.
