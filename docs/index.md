---
layout: home

hero:
  name: PACO Interceptor
  text: Catching drones with drones
  tagline: Guidance, vision and hardware for a multirotor that finds and intercepts other drones. Built on PX4 and ROS 2.
  image:
    light: /logo-light.svg
    dark: /logo-dark.svg
    alt: PACO Interceptor logo
  actions:
    - theme: brand
      text: Start here
      link: /overview/mission
    - theme: alt
      text: Run the simulation
      link: /software/simulation
    - theme: alt
      text: GitHub
      link: https://github.com/PACO-Interceptor

features:
  - title: Guidance
    details: Pursuit and proportional navigation, running as PX4 flight modes from ROS 2.
    link: /subsystems/guidance
  - title: Vision
    details: A YOLO detector trained for air-to-air views, meant to run on a Jetson Nano on board.
    link: /subsystems/vision
  - title: Hardware
    details: The airframe, the companion computer, the video link and the recovery system.
    link: /subsystems/hardware
  - title: Simulation
    details: Two PX4 SITL vehicles in Gazebo, an interceptor and a target, to test everything before flying.
    link: /software/simulation
---
