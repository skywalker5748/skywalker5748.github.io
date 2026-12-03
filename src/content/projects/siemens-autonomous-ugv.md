---
title: "Siemens Autonomous UGV"
summary: "Using camera feedback to steer toward a bottle, line up the gripper and pick it up."
discipline: "Embedded autonomy"
role: "Team lead · Controls & vision"
organization: "UC Irvine · Siemens"
order: 2
featured: 2
cover: "ugv_poster.webp"
alt: "The UCI and Siemens project poster beside the wheeled rover and its orange pickup arm."
caption: "Our prototype at the UCI showcase. The camera, skid-steer chassis and pickup arm had to work within the same reach envelope."
kind: "photo"
roverDemo: true
figures: [{"file":"ugv_dimensions.webp","alt":"Plan and side views showing the rover chassis and the reach of the pickup arm.","caption":"The dimensioned design helped the team check where the arm could reach once the vehicle had aligned with the bottle."}]
---

## From image position to steering

The team’s task was to locate an empty bottle, drive to it and bring it back. A successful detection only supplied a point in the camera frame. The chassis still had to turn toward the target and finish the approach within reach of the arm.

## My contribution

I led a six-person mechanical, electrical and software team. I built the embedded vision pipeline, translated the bottle’s horizontal offset into steering commands over UART, and tuned the skid-steer control. I also coordinated the interfaces between driving, arm sequencing and manual override.

## What testing exposed

I organized subsystem checks before end-to-end retrieval tests. At short range, the minimum motor speed limited fine steering corrections. At greater distances, the camera resolution limited detection. Separating those cases gave the team two specific redesign priorities.
