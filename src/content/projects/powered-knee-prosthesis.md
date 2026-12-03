---
title: "Powered Knee Prosthesis"
summary: "At Michigan’s Precision Systems Design Laboratory, I worked with Prof. Shorya Awtar on a powered knee prosthesis. I combined thigh motion and foot-pressure measurements to estimate gait phase and adjust knee assistance."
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
figures:
  - file: stride-demo-day.webp
    alt: Three Stride Robotics team members stand behind a table displaying the powered knee prototype.
    caption: Our Stride Robotics team with the powered knee prototype at Impact Venture Demo Day.
---

During slow walking, the thigh can pass through the same angle as the foot takes weight and again as it leaves the ground. I used pressure at the heel and forefoot to tell those events apart. The estimated phase of the step sets the stiffness and damping of the powered knee.

I wrote the calibration and logging tools in Python and MATLAB and helped run bench tests and walking trials. During testing, I plotted measured knee angle alongside the controller’s reference, motor current and speed. Viewing them on a common time axis let me trace a change in actuator demand back to the motion that prompted it.
