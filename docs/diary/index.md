# Project diary

What happened, in the order it happened. Each entry starts from a post on [David Rodríguez's LinkedIn](https://www.linkedin.com/in/davidrelbahri/) and links to the pages that hold the current details. Newest first.

The rest of the site describes the project as it is now. This page doesn't get rewritten: if something here is out of date, the linked page has the current version.

## 2026-09-08 · Flight controller and ESP32 on the bench

The drone connected to an ESP32, which runs the parachute deployment system. The first step is a serial bridge: the ESP32 forwards everything between its USB port (to the PC, `115200` baud) and a UART wired to the flight controller (`921600` baud, RX on GPIO 16, TX on GPIO 17).

The parachute itself is described in [Hardware → Recovery system](/subsystems/hardware#recovery-system), and how it is tested in the [test plan](/overview/testing#safety-systems-first).

![The drone on the bench, connected to an ESP32, with the Arduino IDE and a terminal on the screen behind it](/diary/2026-09-08-esp32-parachute.jpg)

## 2026-08-26 · First crash

Things don't always go as planned. Smoke came out of Paco just before control was lost, and it crashed with a broken arm. Afterwards all four motors had charred winding insulation, one much worse than the others, but none was shorted.

What the log shows (flight of 2026-08-21):

- The roll rate oscillated on its own up to ±240 °/s while the setpoint stayed flat.
- A narrow, stable band at `18–20 Hz` showed up in the gyro spectrum in bursts. It wasn't there in bench tests without propellers.
- Control was lost at about `52.16 s`. Just before, the four motor commands were balanced (≈ `0.17`); within 0.3 s they were driven to 0 / 1 / 1 / 0 and the allocator reported that the requested torque couldn't be achieved.
- The battery went from about `24.1 V` at `11 A` to `19.2 V` at `40 A`, with peaks near `123 A`. The voltage drop came after the loss of control, not before.

The first hypothesis was ESC desync: the ESC was still on its factory timing and demag settings. The log points to a sudden loss of thrust on one side, but on its own it can't tell desync apart from a motor, propeller or wiring failure, because BLHeli_S gives no RPM or current telemetry to PX4. The analysis is in [this thread on the PX4 forum](https://discuss.px4.io/t/help-on-analyzing-log-possible-esc-desync-leading-to-motor-failure/49473).

What changes: the ESC is set up for each motor and propeller combination ([Hardware → ESC set-up](/subsystems/hardware#esc-set-up)), and the interceptor is brought up step by step, looking for the same signature on the bench with propellers before flying again ([test plan](/overview/testing#bringing-up-the-interceptor)).

<img src="/diary/2026-08-26-paco-crash.jpg" alt="Paco after the crash, with a broken arm" width="360">

[Original post](https://www.linkedin.com/feed/update/urn:li:activity:7498265571935883264/)

## 2026-08-19 · Meet Paco

Paco, the first interceptor airframe, assembled and ready for flight testing. The component list is in [Hardware](/subsystems/hardware#paco).

![Paco, the FPV-style interceptor, on the bench](/diary/2026-08-19-meet-paco.jpg)

[Original post](https://www.linkedin.com/feed/update/urn:li:activity:7495728782348206080/)

## 2026-08-13 · How proportional navigation works

The proportional navigation law:

$$
a = N \, V_c \, \dot{\lambda}
$$

- $a$: commanded acceleration.
- $\dot{\lambda}$: line-of-sight (LOS) rate between interceptor and target.
- $V_c$: closing velocity.
- $N$: navigation gain.

The law commands an acceleration that corrects the path whenever the LOS rate drifts away from zero. $N$ sets how hard the interceptor corrects its heading; it is usually kept between 3 and 5 because of the vehicle's structural limits. The project uses `3.5`.

This is also why the PN mode falls back to pursuit at close range: very close to the target, a small change in its path makes the LOS rate spike, and the resulting acceleration command has to be capped.

The 3D form used in the code is in [Guidance → Proportional navigation](/subsystems/guidance#proportional-navigation-pn).

<img src="/diary/2026-08-13-pn-geometry.gif" alt="Animation of the interceptor (red) closing on the target (blue), with the line of sight between them" width="300">

[Original post](https://www.linkedin.com/feed/update/urn:li:activity:7493584666403450880/)

## 2026-08-09 · Proportional navigation mode

The first version of the interceptor package (2026-08-02, below) used pure pursuit. This update adds a proportional navigation (PN) mode. Instead of aiming at the target, it tracks the line-of-sight rate and commands an acceleration proportional to it, the same principle used in missile guidance. It runs as a PX4 flight mode through the `px4_ros2` interface library.

PN works well at long range but gets unstable as the range shrinks, because the LOS-rate estimate becomes noisy up close. Below a minimum range (`7 m`) the mode switches to pure pursuit for a stable terminal approach.

The run below is in SITL: two X500s in Gazebo, the interceptor (vehicle 1) and the target (vehicle 2), watched from QGroundControl. The target flies a mission and the interceptor, in PN mode, cuts across to meet it. To run it yourself, see [Run the simulation](/software/simulation).

<video controls muted playsinline preload="metadata" poster="/diary/2026-08-09-pn-sitl.jpg" style="width: 100%">
  <source src="/diary/2026-08-09-pn-sitl.mp4" type="video/mp4">
</video>

[Original post](https://www.linkedin.com/feed/update/urn:li:activity:7492151151623090176/)

## 2026-08-02 · First interceptor package: pure pursuit

The first ROS 2 package of the project: a simple interceptor mode for PX4. The interceptor uses pure pursuit, flying at the target's current position, with the GPS positions of both UAVs as input. It is built with tf2 broadcasters and listeners and a custom PX4 external mode.

It was a proof of concept. The next step set out in the post was to estimate the target position from onboard sensors, such as a camera, and use that as the input.

SITL run: two X500s in Gazebo, watched from QGroundControl. The target (vehicle 2) holds position and the interceptor (vehicle 1) flies straight at it.

<video controls muted playsinline preload="metadata" poster="/diary/2026-08-02-pursuit-sitl.jpg" style="width: 100%">
  <source src="/diary/2026-08-02-pursuit-sitl.mp4" type="video/mp4">
</video>

[Original post](https://www.linkedin.com/feed/update/urn:li:ugcPost:7489737165858476032/)
