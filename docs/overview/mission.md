# Mission and CONOPS

The goal is a multirotor that can find a small drone in the air, follow it and intercept it, with detection and guidance running on board.

::: warning Draft
The concept of operations is being written from the project documents. The phases below are a proposed outline for that text, not the final CONOPS.
:::

## What we know so far

- **Targets:** small multirotor and fixed-wing drones, in daylight. This is the scope the detector is trained for.
- **Interceptor:** a PX4 multirotor with a Jetson Nano as companion computer.
- **On board:** the detector runs on the Jetson and the guidance modes run as PX4 flight modes.

## Proposed phases

1. **Search.** The interceptor flies and scans with its camera.
2. **Detection.** The vision system finds the target and confirms it over several frames.
3. **Tracking.** The target's position and velocity are estimated from the detections.
4. **Interception.** The guidance law steers the interceptor towards the target.
5. **End of mission.** To be defined, including the role of the recovery system.

## Where each phase lives

| Phase | Subsystem | Status |
|---|---|---|
| Detection | [Vision](/subsystems/vision) | Detector trained, on-board speed not measured yet |
| Tracking | [Guidance](/subsystems/guidance) | Uses simulator data today, estimator in progress |
| Interception | [Guidance](/subsystems/guidance), [Control](/subsystems/control) | Working in simulation |
| Recovery | [Hardware](/subsystems/hardware) | In design |
