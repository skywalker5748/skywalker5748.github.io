---
title: "Adaptive Cruise Control"
summary: "Switching between speed tracking and distance control as a lead vehicle changes speed or enters the lane."
discipline: "Model predictive control"
role: "Disturbance-observer MPC developer"
organization: "University of Michigan · Course project team"
order: 3
featured: 3
cover: "acc_system.webp"
alt: "Two road diagrams showing the following vehicle, lead vehicle and separation distance in two operating modes."
caption: "The controller switches between following a speed reference and maintaining separation from a lead vehicle."
kind: "figure"
github: "https://github.com/skywalker5748/Adaptive-MPC-Curise-Control"
figures: [{"file":"acc_disturbance_observer.webp","alt":"Time histories from the disturbance-observer cruise-control simulation.","caption":"My MATLAB simulation of the disturbance-observer controller. Read the traces across the lead-vehicle change to see how the response settles after a mode switch."}]
---

## The control problem

When the road is clear, the vehicle tracks a requested speed. When a slower vehicle cuts in, the available gap becomes the binding constraint. Our course team compared four constrained control formulations across changes in lead-vehicle behavior.

## My contribution

I implemented the disturbance-observer model predictive controller in MATLAB and generated its simulation plots. The observer estimates sustained mismatch in the prediction model. I also wrote the simulation setup and contributed to the team comparison.

## Validation

We tested cruise-to-following transitions and changes in the lead vehicle’s motion. All four formulations respected the constraints in the evaluated simulations. The observer recovered promptly after a disturbance, with some fluctuation around switching. The incremental formulation produced the smoothest actuation.
