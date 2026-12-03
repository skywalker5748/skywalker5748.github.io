---
title: "Safe Reinforcement Learning"
summary: "In Michigan’s reinforcement learning course, my team studied how policies learn under a safety-cost limit. I designed PPO-LagQ, a method that uses tabular Q-learning to adjust the penalty for exceeding that limit."
discipline: "Learning-based control"
order: 5
cover: "safe_environments.webp"
alt: "Simulation views of six continuous-control benchmark tasks."
caption: "Six velocity-control tasks used in the team’s CPO and PPO-Lagrangian benchmark."
kind: "figure"
github: "https://github.com/skywalker5748/Safe_RL-CPO-and-PPO-Larg-Approach"
---

We first compared constrained policy optimization (CPO) and PPO-Lagrangian on six velocity-control tasks. We tracked both reward and cost across random seeds. PPO-Lagrangian often finished with a higher reward, but its cost could spike during training. CPO generally stayed closer to the prescribed limit.

A single cost reading cannot tell whether a policy is approaching the limit or recovering from a violation. I used the cost error, its recent trend and the current penalty as inputs to PPO-LagQ. We evaluated the penalty-adaptation methods in a separate set of experiments on two environments.
