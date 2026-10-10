# Control

::: warning Draft
Airframe tuning, failsafes and flight-test notes are still to be added.
:::

Low-level control is PX4's job. Our code doesn't send motor commands: the [guidance modes](/subsystems/guidance) send a `TrajectorySetpoint` (velocity, acceleration and yaw) and PX4's position, attitude and rate controllers follow it within their own limits.

## Flight modes

The guidance modes register with PX4 through px4-ros2-interface-lib, so they show up in QGroundControl next to the built-in modes:

- **Pursuit Intercept**
- **PN mode**

Only one of them is registered at a time. A mode refuses to arm until it has received target data, and switching to *Hold* or *Land* hands control back to PX4.

## Before flying

Every change to a mode is tested in [simulation](/software/simulation) first, with large and small distances and with horizontal and vertical target motion.
