---
title: "Safe Reinforcement Learning"
summary: "Comparing how constrained learning algorithms trade off task reward and safety cost during training."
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

## Learning near a cost limit

Two policies can reach similar returns while accumulating very different safety costs along the way. Our team compared constrained policy optimization (CPO) and PPO-Lagrangian, tracking reward and cost throughout training.

## My contribution

I designed PPO-LagQ, a tabular Q-learning approach to adapting the penalty. Its decision uses the current cost error, the cost trend and the current penalty. This was one of the team’s penalty-adaptation variants.

## Validation

We compared the two base algorithms on six tasks across multiple random seeds. In a separate experiment, we evaluated penalty adaptations in two environments. Across the baseline runs, CPO generally kept cost closer to the limit. PPO-Lagrangian often achieved higher final reward, with larger temporary cost spikes and greater sensitivity to the seed.
