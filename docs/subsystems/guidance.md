# Guidance

The guidance decides where the interceptor should go. It doesn't drive the motors: it sends velocity, acceleration and yaw references to PX4, and PX4's controllers do the rest.

The code lives in [ws_interceptor](https://github.com/PACO-Interceptor/ws_interceptor). Its [wiki](https://github.com/PACO-Interceptor/ws_interceptor/wiki) goes through the code line by line.

## Data flow

1. Each PX4 instance publishes its `VehicleOdometry`: instance `0` is the interceptor, instance `1` the target.
2. Two nodes turn that odometry into tf2 transforms (`map → interceptor/base_link` and `map → target/base_link`). The target node also publishes `target/velocity`.
3. The active guidance mode reads the target from tf2 every 50 ms, computes a setpoint and sends it to PX4 as a `TrajectorySetpoint`.

The modes are C++ classes built on [px4-ros2-interface-lib](https://github.com/Auterion/px4-ros2-interface-lib), so PX4 sees them as normal flight modes and they can be picked from QGroundControl.

## Modes

### Pursuit

Flies straight at the target's current position.

- Horizontal speed up to `5 m/s`, vertical up to `2 m/s`.
- Yaw points along the horizontal line of sight.
- Only needs the target's position.

### Proportional navigation (PN)

Looks at how fast the line of sight between the two drones is rotating and adds a lateral acceleration to cancel that rotation, so the interceptor heads for where the target will be, not where it is.

The command is

$$
\boldsymbol{\omega} = \frac{\mathbf{r} \times \mathbf{v}_{rel}}{\lVert \mathbf{r} \rVert^2},
\qquad
\mathbf{a}_{cmd} = N \, (\boldsymbol{\omega} \times \mathbf{v}_{rel})
$$

where $\mathbf{r}$ is the line of sight and $\mathbf{v}_{rel}$ the target's velocity relative to the interceptor. The pursuit velocity is always sent; the PN acceleration is added on top when the target is far enough.

| Constant | Value |
|---|---|
| Navigation constant $N$ | `3.5` |
| Max horizontal speed | `7 m/s` |
| Max vertical speed | `2 m/s` |
| Max acceleration | `3 m/s²` |
| PN off below | `7 m` |

Both modes report success the first time the distance drops below 1 m and keep chasing if the target gets away again.

## Current limitations

- **Privileged data.** In simulation the target's position and velocity come straight from its own PX4. A real target won't share them, so an estimator fed by the vision system is in development.
- **Stale data.** The modes check that target data has arrived, but not how old it is. Timeouts are still to be added.
