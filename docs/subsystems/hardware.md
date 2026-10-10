# Hardware

Two vehicles are in use: **Paco**, the interceptor, and a **Holybro X500 V2**, which is the test bed for the parachute and for the link between the flight controller and the parachute's microcontroller.

## Paco

An FPV-style quadcopter that runs PX4. The next frame should have folding arms and 3D-printed parts, as set in the [requirements](/overview/requirements#air-vehicle).

| Part | Component | Notes |
|---|---|---|
| Flight controller | Holybro Kakute H7 V1.5 | PX4 |
| ESC | SpeedyBee BLS 60A 4-in-1 | BLHeli_S, DShot600 |
| Motors | T-Motor 2207 V3, 2080 kV | Being replaced with a similar 2207 motor |
| Battery | Gens Ace 6S LiPo | The cell count is under review now that top speed is limited |
| GNSS | Holybro Micro M10 | On a flight-controller UART |
| RC receiver | TBS Crossfire Nano RX | CRSF |
| Companion computer | NVIDIA Jetson Nano 4 GB | Runs the detector and the ROS 2 nodes |
| Video link | Raspberry Pi with RubyFPV | Digital video to the ground. See [Datalink](/subsystems/datalink/) |
| Power | PDB and UBEC | Separate supply for the electronics |

The stack, from top to bottom: camera, then PDB, UBEC, flight controller, ESC, Raspberry Pi, RC receiver and Wi-Fi module, then the video antenna, the Jetson Nano and the battery at the bottom.

Open points in the layout:

- Where to put the GNSS antenna, away from the ESC and the motors.
- Interference between the video link and the Wi-Fi module, which share bands.
- The video antenna sits between layers.
- Heat from the Jetson sitting above the battery.
- The centre of gravity, which is being worked out component by component.

### ESC set-up

BLHeli_S settings depend on the motor and the propeller. Motor timing and demag compensation are set for each motor and propeller combination, and the set-up is repeated whenever either changes. Under load, the battery voltage should not drop below 19 V.

## Recovery system

A parachute packed in a spring-loaded tube:

- A spring sits under a piston. The parachute goes on top of the piston, with a separator between spring and canopy so they don't tangle.
- A servo holds the lid shut. When the servo lets go, the spring pushes out the piston and the parachute.
- The servo is driven by its own microcontroller, so the release still works if the flight controller fails.
- The tube and the piston are 3D-printed. The tube length is set by the size of the folded parachute, so the spring is still compressed with the canopy inside.
- A 1 m test canopy with 12 lines is used to check deployment.

Tests go in this order: repeated deployments on the bench, a mass budget, a drop test without a drone, and finally integration on the X500 V2.

## Tools

- **CAD:** CATIA V5.
- **Printing:** Bambu Lab A1, in PLA and PETG.
- **Ground station:** QGroundControl.
