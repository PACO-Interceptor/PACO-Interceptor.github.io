# Vision

The vision system finds the target drone in the camera image and gives its centre, which is what the camera and the guidance aim at. It has to work from another drone, in flight, on a Jetson Nano.

The code is in the `drone-detector` repository of this organization, which is not public yet.

## How it works

- **Model:** Ultralytics YOLO. The reference model is `yolo26n` at 640 px. A `yolo11n` model is kept as a fallback for the Jetson.
- **Confirmation:** a drone is reported only after it has been detected in 5 of the last 8 frames, so a false alarm that lasts one frame never gets through.
- **Tracking:** each drone gets a track ID from BoT-SORT, which compensates for the camera's own motion.
- **Threshold:** the confidence threshold is 0.35, chosen for a precision of at least 0.98.
- **Output:** a log with one row per drone and frame (time, track, confidence, centre and size), which is what a gimbal controller needs.
- **Sources:** webcam, video files, images or an IP camera over RTSP.

A second stage is planned but not built yet. Once a drone is tracked, a 640 × 640 window around it is cut from the full-resolution image, where the drone keeps its real size, to refine its centre. Whether it's worth the cost will be decided on the Jetson.

## Training data

| Dataset | What it adds |
|---|---|
| [DUT Anti-UAV](https://github.com/wangdongdut/DUT-Anti-UAV) | Drones seen from the ground |
| COCO (birds, airplanes, kites) | Things that look like drones but aren't |
| [Det-Fly](https://github.com/Jake-WU/Det-Fly) | Multirotors seen from another drone |
| [NPS-Drones](https://engineering.purdue.edu/~bouman/UAV_Dataset/) | Small fixed-wing drones seen from an aircraft |
| KIOS UAV | Drones seen from above |
| Drone vs. Bird | Drones it has never seen, and birds (test only) |

No images are stored in the repository. Each dataset is downloaded from its source and prepared with a script.

## Results

Test results will be published here once the detector repository is public.

## Status and next steps

- It works on a PC. Running it on the Jetson Nano is the next step, and the real frame rate there will decide whether it is fast enough on board.
- Known weak points: very small fixed-wing drones, drone models it has never seen (each needs a few images of its own) and small light objects on the ground seen from above.
