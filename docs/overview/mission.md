# Mission and CONOPS

**PACO** stands for *Prototype of Aerial Counter-drone Operations*. It is a multirotor that finds a target drone with its own camera and takes it down by hitting it: a kinetic collision, with no warhead and no jamming.

::: info Source
This page summarises version 1 of the project's concept of operations (CONOPS). Some values are still marked as to be defined in that document, and they are left that way here.
:::

## Scope of the prototype

- **Goal:** take the system to TRL 5.
- **Where:** only in controlled environments, such as authorised flying fields.
- **Weather:** good visibility only (sunny or cloudy, no fog).
- **First target:** a helium balloon. A second drone comes later.
- **Reuse:** the interceptor should survive the hit, come back and fly again.

## System overview

| Segment | What it does |
|---|---|
| Air vehicle | Detects the target with an on-board camera, estimates where it is and flies the interception. Detection and guidance run on the companion computer to keep latency low. |
| Ground station (GS) | QGroundControl. Starts the mission, receives telemetry and video, and confirms the target before any attack. |
| Data link | Two-way. The uplink carries commands, the downlink carries telemetry and live video. See [Datalink](/subsystems/datalink/). |
| RC link | A dedicated switch on the pilot's radio takes manual control at any time, ignoring the companion computer. |
| GNSS | Gives the global frame for take-off, return and geofencing. |

An operator stays in the loop: the interceptor proposes a target, but tracking and the final attack both need a confirmation from the ground station.

## Mission phases

| Phase | What happens | Moves on when |
|---|---|---|
| Setup | Power-up with motors locked, link checks, GNSS fix, sensor checks, status report to the GS. | All checks pass. |
| Standby | Keeps monitoring sensors and the link while it waits. | The GS sends arm and take-off. |
| Take-off | Vertical climb to the set altitude, checked with barometer and GNSS. | Altitude reached. |
| Positioning | Holds position and checks the error. | The position is stable. |
| Search | Turns on the camera and looks for targets, hovering or on a patrol path. | A target is confirmed over time **and** the GS authorises tracking. |
| Tracking | Steers towards the target using the line-of-sight rate. | The GS gives the interception command. |
| Interception | Accelerates along the computed vector until the hit. | Contact with the target. |
| Recovery | Checks motors, links and sensors, and stabilises. | Stable and under control. |
| Return | Flies back over the take-off point. | Over the start point. |
| Descent and landing | Descends to 1 m, then lands slowly. | On the ground for a few seconds. |
| End of mission | Motors off, final sensor check. | No new orders from the GS. |

If the vehicle loses its position during the search, it goes back to positioning. If it loses the target during tracking, it goes back to search.

## Emergency modes

| Mode | Trigger | Action |
|---|---|---|
| Abort | A step fails several times in a row, or takes too long. | Alerts the operator and tries once more. |
| Safe failure | A non-critical problem: a sensor stops responding, the GS link is lost, low battery. | Returns home. |
| Critical failure | The vehicle can no longer fly safely: lost motor, broken frame, short circuit, flight controller failure. | Deploys the parachute. |
| Parachute | After a critical failure, or if it cannot stabilise after the hit. | Cuts the motors and ejects the parachute. |
| Override | A switch on the pilot's radio. | Manual control takes over. |

## Scenarios

The CONOPS checks the design against six scenarios:

1. **Successful interception.** The target is hit and the interceptor comes back in one piece, even if it lost the target for a moment on the way.
2. **No interception.** Nothing is broken, but the mission can't be completed: the target isn't detected, the vehicle can't catch it, the link is lost, the battery runs low or the wind is too strong. The vehicle aborts and returns.
3. **Failure before flight.** A problem is found on the ground (link, GNSS, sensors, motors, battery, GS software) and the mission ends there.
4. **Total loss of stability.** Strong gusts, badly calibrated sensors or the hit itself leave the vehicle out of control. The parachute is deployed.
5. **Non-critical failure in flight.** For example a broken camera mount or antenna. The vehicle can still fly, so it returns home.
6. **Critical failure in flight.** For example a lost motor or propeller, or a dead flight controller. The parachute is deployed.

## Main risks

- **After the hit.** Pieces of the target, such as balloon fabric, can end up in the propellers. A damaged frame could also stop the parachute from opening.
- **One sensor.** Detection relies on a single camera, which is sensitive to glare and low contrast.
- **GNSS.** Positioning depends on GNSS, which can be degraded or jammed.
- **Link range.** Running the companion computer over Wi-Fi limits the range.
- **Guidance tuning.** A badly tuned proportional navigation law can chase the target forever or orbit it without closing.
- **Test bias.** Tests in good weather and on a balloon don't represent a real interception, so their results have to be read with care.
