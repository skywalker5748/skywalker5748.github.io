---
title: "Adaptive Cruise Control"
summary: "For a model predictive control course at Michigan, I implemented a disturbance observer for adaptive cruise control. My teammates and I compared four controllers as a simulated vehicle switched between cruising and following."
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

A car cruising at its set speed has to respond differently when a slower vehicle cuts into its lane. In MATLAB, I incorporated an estimate of the lead vehicle’s motion into the prediction model so the controller could adjust acceleration while enforcing the spacing constraint.

I set up the simulations and plotted how the observer-based controller responded to changes in traffic. All four designs met the constraints in the scenarios we tested. The observer-based design recovered quickly after a disturbance, with some fluctuation at the mode switch. The incremental design gave the smoothest acceleration profile.
