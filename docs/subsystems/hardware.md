# Hardware

Two vehicles are in use: **Paco**, the interceptor, and a **Holybro X500 V2**, which is the test bed for the parachute.

## Paco

An FPV-style quadcopter that runs PX4. The next frame should have folding arms and 3D-printed parts, as set in the [requirements](/overview/requirements#air-vehicle).

| Part | Component | Notes |
|---|---|---|
| Flight controller | Holybro Kakute H7 V1.5 | PX4 |
| ESC | SpeedyBee BLS 60A 4-in-1 | BLHeli_S, DShot600 |
| Motors | T-Motor 2207 V3, 2080 kV | Being replaced with a similar 2207 motor |
| Battery | Gens Ace G-Tech 6S 2500 mAh 80C | A single pack |
| GNSS | Holybro Micro M10 | On a flight-controller UART, on a mast at the top |
| RC receiver | RadioMaster RP3 Diversity, ExpressLRS 2.4 GHz | CRSF |
| Companion computer | NVIDIA Jetson Nano 4 GB (Waveshare kit) | Runs the detector and the ROS 2 nodes |
| Camera | Not chosen yet | On the Jetson's CSI port |
| Video link | Raspberry Pi 3B with RubyFPV and a BL-M8812EU2 Wi-Fi module | Digital video to the ground at 5.8 GHz. See [Datalink](/subsystems/datalink/) |
| Telemetry | 433 MHz radio or MAVLink over ExpressLRS | Not decided yet |
| Power | Matek PDB-HEX and two UBECs | One UBEC for the Jetson, the other for the Pi, the Wi-Fi module and the servo |

The airframe is a printed cylindrical body with three discs (revision D of the CAD):

- On the axis at the bottom, the parachute tube, with its release servo underneath.
- The battery sits off the axis and passes through the lowest disc.
- On that disc, the stack (PDB, ESC, flight controller and RC receiver) and the two UBECs.
- The Raspberry Pi 3B hangs under the middle disc, and the Jetson Nano sits on top of it, with the Wi-Fi module and room for a telemetry radio beside them.
- The GNSS antenna is on a mast above the top disc. The video and RC antennas stick out of the body.

Open points in the layout:

- Endurance: the estimate is `4.6` to `5.2 min` of hover, with no margin over the `5 min` target. The printed structure has to lose about `100 g`.
- The centre of gravity is about `10 mm` off the axis, towards the battery.
- Arm length: whether the propellers clear the body with the 7-inch arms of the Mark4 V2 frame, or 8-inch arms are needed.
- The 2.4 GHz RC receiver has to be kept away from the Jetson's USB 3 ports, and the Pi's own Wi-Fi and Bluetooth turned off.
- A thermal test of the ESC, which gets air that is already warm.

### ESC set-up

BLHeli_S settings depend on the motor and the propeller. Motor timing and demag compensation are set for each motor and propeller combination, and the set-up is repeated whenever either changes. Under load, the battery voltage should not drop below 19 V.

## Recovery system

A parachute packed in a spring-loaded tube:

- A spring sits under a piston. The parachute goes on top of the piston, with a separator between spring and canopy so they don't tangle.
- A servo holds the lid shut. When the servo lets go, the spring pushes out the piston and the parachute.
- The servo is driven by its own microcontroller, so the release still works if the flight controller fails.
- The tube and the piston are 3D-printed. The tube length is set by the size of the folded parachute, so the spring is still compressed with the canopy inside.
- A 1 m test canopy with 12 lines is used to check deployment.
- The final canopy size is still open: the current tube is big enough only if the canopy is at least `1.2 m` across, which is what it takes to come down at about `5 m/s` with the drone's weight. A larger canopy would need a wider tube.

Tests go in this order: repeated deployments on the bench, a mass budget, a drop test without a drone, and finally integration on the X500 V2.

## Tools

- **Printing:** Bambu Lab A1, in PLA and PETG.
- **Ground station:** QGroundControl.
