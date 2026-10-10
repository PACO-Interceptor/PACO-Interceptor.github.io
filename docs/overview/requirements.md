# Requirements

The requirements come from the CONOPS and are kept in a sheet that can be imported into the Simulink Requirements Editor. All of them are **under review**.

The **Proto** column says whether a requirement applies to the current prototype (✓), is left for later versions (–) or hasn't been decided (TBD). Values marked [TBD] are still to be defined.

## Operational

| ID | Requirement | Proto |
|---|---|:-:|
| opReq_01 | The interceptor is launched only after an operator confirms it from the ground station (human in the loop). | ✓ |
| opReq_02 | The system intercepts and disables a target drone by kinetic collision. | – |
| opReq_03 | It operates only in controlled environments, such as authorised flying fields. | ✓ |
| opReq_04 | During prototyping it flies only in weather with good visibility: sunny or cloudy, no fog. | ✓ |
| opReq_05 | The interceptor keeps its structural integrity after the collision, so it can be recovered and reused. | ✓ |
| opReq_06 | One person can carry the interceptor and everything needed to launch it without much effort. | ✓ |
| opReq_07 | If the command and control link is lost, the system aborts by itself and starts its emergency procedures. | ✓ |
| opReq_08 | The prototype includes measures that reduce the risk to people and property on the ground, in any mode. | ✓ |
| opReq_09 | The operator can pause the interception, fly manually and restart the autonomous mission without landing. | – |

## Air vehicle

### High level

| ID | Requirement | Proto |
|---|---|:-:|
| plat_HLR_01 | The frame and propellers survive the hit without damage that prevents further flight. | ✓ |
| plat_HLR_02 | Folding arms, as modular as possible and preferably 3D-printable. | ✓ |
| plat_HLR_03 | Enough top speed and thrust-to-weight ratio to catch a target equivalent to a 6-inch FPV drone. | ✓ |
| plat_HLR_04 | Enough battery for a full cycle: take-off, positioning, search, interception and return. | ✓ |
| plat_HLR_05 | The parachute release is an independent system, triggered by the flight controller or by itself if it detects that the flight controller has failed. | – |
| plat_HLR_06 | It lands vertically on its own frame or arms. | ✓ |
| plat_HLR_07 | The power system isolates the motors from the on-board computers, and measures voltage and current in real time. | ✓ |
| plat_HLR_08 | A 2-axis gimbal for the camera. | – |

### Structure

| ID | Requirement | Proto |
|---|---|:-:|
| plat_LLRs_STR_01 | Frame and electronics withstand [TBD] g. | ✓ |
| plat_LLRs_STR_02 | The frame withstands at least [TBD] J of impact energy. | – |
| plat_LLRs_STR_03 | The frame protects the hardware from rain, dust and strong sun. | – |
| plat_LLRs_STR_04 | A parachute anchor point that lets it open cleanly without damaging the frame. | – |
| plat_LLRs_STR_05 | Quick access to the battery and the rest of the hardware. | ✓ |

### Propulsion

| ID | Requirement | Proto |
|---|---|:-:|
| plat_LLRs_PROP_01 | Top speed of 200 km/h. | ✓ |
| plat_LLRs_PROP_02 | Cruise speed of 120 km/h, for enough kinetic energy at the hit. | ✓ |
| plat_LLRs_PROP_03 | The area around the motors reduces the risk of debris getting into them. | – |
| plat_LLRs_PROP_04 | Motor temperature below 80 °C. | ✓ |
| plat_LLRs_PROP_05 | ESC temperature below 80 °C. | ✓ |
| plat_LLRs_PROP_06 | Peak current draw below what the battery can deliver. | ✓ |
| plat_LLRs_PROP_07 | Continuous current draw below what the battery can deliver. | ✓ |

::: tip First flights
The speed targets are for the final vehicle. For the first flights the team agreed to use smaller propellers and stay around 80 km/h, which gives more control and more time to react.
:::

### GNSS

| ID | Requirement | Proto |
|---|---|:-:|
| plat_LLRs_GNSS_01 | Several constellations at once (Galileo, BeiDou, GLONASS, GPS). | ✓ |
| plat_LLRs_GNSS_02 | Update rate of at least 10 Hz. | ✓ |
| plat_LLRs_GNSS_03 | Circular error probable below 2 m. | ✓ |
| plat_LLRs_GNSS_04 | Available more than 99 % of the time during tests. | ✓ |
| plat_LLRs_GNSS_05 | Compatible with PX4 and ArduPilot. | ✓ |

### Links

| ID | Requirement | Proto |
|---|---|:-:|
| plat_LLRs_COMMS_EXT01 | Video link protocol: RubyFPV over 5.8 GHz, fed by H.264 over RTP from the Jetson. See [Datalink](/subsystems/datalink/). | ✓ |
| plat_LLRs_COMMS_EXT02 | RC link protocol: [TBD]. | ✓ |
| plat_LLRs_COMMS_EXT03 | Delay between ground station and vehicle below 100 ms. | ✓ |
| plat_LLRs_COMMS_EXT04 | Link available more than 99 % of the time within range. | ✓ |
| plat_LLRs_COMMS_EXT05 | Redundant antennas, against multipath. | – |
| plat_LLRs_COMMS_INT01 | MAVLink between the flight controller and the companion computer. | ✓ |

The guidance modes actually talk to PX4 through uXRCE-DDS and ROS 2. See [Guidance](/subsystems/guidance).

## Ground station

| ID | Requirement | Proto |
|---|---|:-:|
| gs_HLR01 | The ground station software is QGroundControl, for compatibility with PX4. | ✓ |

## Guidance, navigation and control

| ID | Requirement | Proto |
|---|---|:-:|
| gnc_HLR_01 | Automatic vertical take-off to a preset altitude after the start command. | ✓ |
| gnc_HLR_02 | During the search, the vehicle hovers while the gimbal turns the camera. | – |
| gnc_HLR_03 | The interception path is computed on the companion computer, which sends velocity and attitude commands to the flight controller. | – |
| gnc_HLR_04 | If the target is lost, its path is predicted from past states, going back to search after [TBD] ms. | – |
| gnc_HLR_05 | Attack from above the target when possible, for more energy at the hit and an easier recovery. | – |
| gnc_HLR_06 | Nominal limits may be exceeded if the interception needs it, since the parachute is there as a last resort. | – |
| gnc_HLR_07 | Nominal manoeuvres stay inside the flight envelope. | – |
| gnc_HLR_08 | The moment of impact is predicted with the camera or a proximity sensor, so tests can stop just before contact. | – |
| gnc_HLR_09 | Motor power is cut for [TBD] tenths of a second at the moment of impact. | – |
| gnc_HLR_10 | A recovery mode restores stable flight after the hit or any other upset. | – |
| gnc_HLR_11 | Automatic return to the take-off point after the interception, or on command from the GS. | ✓ |
| gnc_HLR_12 | Controlled vertical landing, cutting power once on the ground. | TBD |
| gnc_HLR_13 | Continue or abort using only the IMU and the camera if GNSS is lost. | – |
| gnc_HLR_14 | Stop the chase and brake if the predicted path would leave the geofence. | ✓ |
| gnc_HLR_15 | Put the vehicle in the best attitude to open the parachute, and fire it anyway if that's not possible. | – |
| gnc_HLR_16 | Without GNSS or a target, land on the spot using inertial sensors and a range finder. | ✓ |
| gnc_HLR_17 | A switch on the radio gives direct manual control, ignoring the companion computer. | TBD |
| gnc_HLR_18 | In manual flight the pilot can choose between angle and acro modes. | ✓ |
| gnc_HLR_19 | Smooth hand-over from autonomous to manual flight. | – |
| gnc_HLR_20 | The autonomous mission can restart from manual flight, from the current state. | – |

## Vision

These come from the detector's own design choices.

| ID | Requirement |
|---|---|
| VIS-01 | Very few false alarms: the confidence threshold is chosen for a precision of at least 0.98, and a drone only counts once it has been seen in 5 of the last 8 frames. |
| VIS-02 | An accurate target centre, since that is what the camera and the guidance aim at. |
| VIS-03 | Works in daylight, from another drone. |
| VIS-04 | Detects multirotors and fixed-wing drones. |
| VIS-05 | Runs on board a Jetson Nano 4 GB. |
