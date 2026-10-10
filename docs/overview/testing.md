# Test plan

Every failure costs time and parts, so testing goes step by step. Each phase has a pass/fail criterion, and its logs are reviewed before moving on.

## Safety systems first

The return-home and parachute logic is tested before anything else, so a later failure doesn't end with the vehicle falling.

| Test | Set-up | Pass when |
|---|---|---|
| Parachute triggers | On the ground, indoors. Faults are induced one by one, for example by covering the GNSS antenna or using an almost empty battery. | Each fault is detected and the parachute deploys in under about 1 s. |
| Loss of control | The vehicle is held in a rig and spun. | Motors cut and parachute out in under about 1 s. |
| Parachute performance | A dummy with the same shape and mass, without electronics, is dropped from height. | It lands softly and undamaged. |
| Geofence return | Low flight (2–3 m) out of the allowed area. | Breach detected in under 3 s, return to within 1 m of the set point, controlled landing. |
| Other returns | Low battery, a failed sensor, or no target found in time. | Same as the geofence return. |

## Flight and detection

No interception yet. These tests check that the vehicle holds altitude, stays stable and sees the target.

- **Balloon:** take off, detect a still balloon at the same height, follow it when it moves, then change altitude and keep it in view.
- **Drone:** the same test with a second drone as the target. It's harder, because a drone is smaller, faster and less visible than a balloon.

## Interception

- **Balloon:** detect it and hit it, from different positions and heights, timing the whole mission.
- **Moving target:** catch a moving target in the shortest possible time.

## Bringing up the interceptor

Before those flights, the interceptor itself is brought up in phases:

0. On the bench, without propellers: set up the ESC for the new motors.
1. On the bench, with propellers and the vehicle held down: look for signs of motor desync and keep the voltage at or above 19 V.
2. Tethered flight.
3. Short manual hover.
4. Widen the flight envelope step by step, up to about 80 km/h.

The parachute follows its own path: repeated bench deployments, a mass budget, a drop test without a drone, then integration on the X500 V2. See [Hardware](/subsystems/hardware#recovery-system).
