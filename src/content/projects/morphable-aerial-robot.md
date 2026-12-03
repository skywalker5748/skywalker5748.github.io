---
title: "Morphable Aerial Robot"
summary: "I work with Prof. Vasileios Tzoumas at the University of Michigan on trajectory tracking for aerial robots that change shape in flight. I built Python simulations to study how the controller responds to changes in vehicle dynamics and external airflow."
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

As the aircraft changes shape, the same control input can produce a different motion. I combined online updates to the vehicle model with nonlinear control and set up repeatable tests on randomized reference paths under disturbances.

I compared the simulated flight path with the reference to see where the two diverged, and checked whether the control updates could run in real time. The video shows the lab’s indoor flight test from two camera angles. The trajectory plot shows a reference path and the corresponding tracking result.
