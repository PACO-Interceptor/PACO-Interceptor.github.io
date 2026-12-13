---
layout: home

hero:
  name: PACO Interceptor
  text: Catching drones with drones
  tagline: Prototype of Aerial Counter-drone Operations. An autonomous interceptor that spots an intruding drone with its own camera, locks on and knocks it out of the sky. Powered by PX4 and ROS 2.
  image:
    light: /hero-light.svg
    dark: /hero-dark.svg
    alt: Radar view of the interceptor locking on to a target drone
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
    details: The interceptor, its components and the spring-loaded parachute that brings it down safely.
    link: /subsystems/hardware
  - title: Simulation
    details: Two PX4 SITL vehicles in Gazebo, an interceptor and a target, to test everything before flying.
    link: /software/simulation
---
