# Run the simulation

Two PX4 SITL instances run in Gazebo: the interceptor (instance `0`) and the target (instance `1`, 20 m to the north). The project's launch file connects them to ROS 2 and starts one guidance mode.

This is the short version. The [ws_interceptor wiki](https://github.com/PACO-Interceptor/ws_interceptor/wiki) explains each step and what to do when something fails.

## Requirements

- Ubuntu 24.04 with ROS 2 Jazzy
- PX4-Autopilot cloned in `~/PX4-Autopilot` and built once
- Micro XRCE-DDS Agent
- QGroundControl
- The workspace built:

```bash
git clone https://github.com/PACO-Interceptor/ws_interceptor.git
cd ws_interceptor
source /opt/ros/jazzy/setup.bash
colcon build --symlink-install
```

## Start everything

Each block goes in its own terminal, in this order.

```bash
# 1. Interceptor (instance 0). Also opens Gazebo
cd ~/PX4-Autopilot
make px4_sitl gz_x500
```

```bash
# 2. Target (instance 1), 20 m to the north
cd ~/PX4-Autopilot
GZ_IP=127.0.0.1 PX4_GZ_MODEL_POSE="0,20" PX4_SIM_MODEL=gz_x500 ./build/px4_sitl_default/bin/px4 -i 1
```

```bash
# 3. Project nodes and the guidance mode (pn or pursuit)
cd ~/ws_interceptor
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 launch interceptor interceptor.launch.py modo:=pn
```

```bash
# 4. Ground station
~/QGroundControl-x86_64.AppImage
```

## Fly

In QGroundControl, pick each vehicle in the top bar:

1. **Target (vehicle 2):** take off, then use *Go to location* to send it somewhere else.
2. **Interceptor (vehicle 1):** take off and select **PN mode** (or **Pursuit Intercept**).

When the interceptor gets within 1 m, the log shows `Target reached. Stopping pursuit.` Switch it to *Hold* or *Land* to finish.

## Check that data is flowing

```bash
ros2 topic hz /target/velocity          # about 10 Hz
ros2 run tf2_ros tf2_echo map target/base_link   # y ≈ 20 at start
```

## Stop

Stop the launch first (it takes about 5 s to close on purpose, so the flight mode can unregister from PX4), then the two PX4 instances.
