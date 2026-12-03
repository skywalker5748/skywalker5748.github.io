---
title: "Powered Knee Prosthesis"
summary: "How can a powered knee recognize a step when the wearer slows down or pauses?"
discipline: "Wearable robotics"
role: "Graduate research assistant"
organization: "Stride Robotics · University of Michigan"
order: 1
featured: 1
cover: "stride_trace.webp"
alt: "Three aligned traces of knee angle and reference, actuator torque and current, and motor speed."
caption: "A recorded run from the project. Around 12–13 seconds, compare the dip in knee angle with the change in motor speed directly below it."
kind: "figure"
video:
  file: powered-knee-walking.mp4
  poster: powered-knee-walking-poster.jpg
  caption: "Walking trial with the powered knee prosthesis between parallel bars."
  width: 540
  height: 960
---

## Estimating a step

A thigh-mounted inertial sensor gives the controller a useful picture of a leg in motion. When the wearer slows down or stops, similar thigh angles can occur at different points in the gait cycle. The assistance needed at those points can differ.

## My contribution

I developed gait-phase estimation and variable-impedance control software and integrated foot-pressure signals with the thigh sensor. Heel and forefoot contact gave the controller another cue for transitions. I also built Python and MATLAB tools for calibration, logging and offline analysis.

## Validation

I supported bench tests and limited walking trials. With angle, current and speed on the same time axis, I could trace a sudden change in actuator demand back to what the reference and joint were doing at that instant. The tests helped us investigate transitions and startup repeatability. Clinical outcomes would require a different evaluation.
