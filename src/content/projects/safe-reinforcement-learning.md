---
title: "Safe Reinforcement Learning"
summary: "In Michigan’s reinforcement learning course, my team studied how policies learn under a safety-cost limit. I designed PPO-LagQ, a method that uses tabular Q-learning to adjust the penalty for exceeding that limit."
discipline: "Learning-based control"
role: "PPO-LagQ design · Benchmark evaluation"
organization: "University of Michigan · Reinforcement learning project team"
order: 5
cover: "safe_environments.webp"
alt: "Simulation views of six continuous-control benchmark tasks."
caption: "Six velocity-control tasks used in the team’s CPO and PPO-Lagrangian benchmark."
kind: "figure"
github: "https://github.com/skywalker5748/Safe_RL-CPO-and-PPO-Larg-Approach"
figures: [{"file":"safe_rewards.webp","alt":"Six panels of reward against training progress for the two algorithms.","caption":"Reward for each benchmark task. The bands show variation across runs."},{"file":"safe_costs.webp","alt":"Six corresponding cost curves across the same benchmark tasks.","caption":"Cost for the corresponding tasks. Compare each panel with its reward plot to see when high reward accompanied a cost excursion."}]
---

We first compared constrained policy optimization (CPO) and PPO-Lagrangian on six velocity-control tasks. We tracked both reward and cost across random seeds. PPO-Lagrangian often finished with a higher reward, but its cost could spike during training. CPO generally stayed closer to the prescribed limit.

A single cost reading cannot tell whether a policy is approaching the limit or recovering from a violation. I used the cost error, its recent trend and the current penalty as inputs to PPO-LagQ. We evaluated the penalty-adaptation methods in a separate set of experiments on two environments.
