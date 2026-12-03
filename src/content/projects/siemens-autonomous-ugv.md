---
title: "Siemens Autonomous UGV"
summary: "I led a six-person team at UC Irvine building a bottle-retrieval rover for a Siemens-sponsored project. I developed the vision and steering software that guided the bottle into reach of the gripper."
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
figures:
  - file: ugv_dimensions.webp
    alt: Plan and side views showing the rover chassis and the reach of the pickup arm.
    caption: The dimensioned design helped the team check where the arm could reach once the vehicle had aligned with the bottle.
  - file: ugv_tianyou.webp
    alt: Tianyou standing beside the Siemens UGV and the team's project poster.
    caption: At the UCI engineering showcase with our autonomous rover.
---

Our rover had to find an empty bottle in a parking lot, pick it up and bring it back. With Prof. David Copp advising the team, I coordinated the camera, drivetrain and arm interfaces. The camera reported the bottle’s horizontal position in the image. I converted its offset from the center into a steering command and tuned the skid-steer drive to line up the approach.

Testing each subsystem separately helped us explain two different failures. At a distance, the camera could lose the bottle. Close to pickup, the motors’ minimum speed made small steering corrections difficult even when the bottle was clearly visible.
