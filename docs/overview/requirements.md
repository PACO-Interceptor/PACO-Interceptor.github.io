# Requirements

::: warning Draft
Only the requirements that already drive design decisions are listed. The full list will come from the project documents.
:::

## Vision

| ID | Requirement | Why |
|---|---|---|
| VIS-01 | A false alarm is worse than a missed detection. | The interceptor must not chase things that aren't drones. The detector uses a high confidence threshold and confirms detections over time. |
| VIS-02 | The target's centre must be located accurately in the image. | The centre is what the camera and the guidance aim at, so it is measured on its own, not only through box overlap. |
| VIS-03 | Works in daylight, from another drone. | Night, dusk and top-down views are out of scope for now. |
| VIS-04 | Detects multirotors and fixed-wing drones. | Both types are in the training data. |
| VIS-05 | Runs on board a Jetson Nano 4 GB. | No ground link is needed to detect the target. |

## Guidance

| ID | Requirement | Why |
|---|---|---|
| GUI-01 | Every guidance mode is tested in SITL before it flies. | Bugs in a flight mode are cheap in simulation and expensive in the air. |
| GUI-02 | The guidance sends references to PX4, not motor commands. | PX4 keeps its own limits and controllers. |
| GUI-03 | The target's state must come from the interceptor's own sensors. | Today it comes from the simulator. See [Guidance](/subsystems/guidance#current-limitations). |
