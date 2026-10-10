# Vision

The vision system finds the target drone in the camera image. It has to work from another drone, in flight, on a Jetson Nano.

The code is in the `detector-drones` repository, which is moving to this organization.

## Approach

- **Model:** Ultralytics YOLO, small enough for the Jetson. The current model is `yolo11n` at 640 px.
- **Two stages, one model:** first the full scene is searched; once the target is found, a window at native resolution around it is used to refine its centre.
- **Confirmation over time:** a detection has to persist across frames before it counts, to keep false alarms down.
- **On board:** the model is exported to ONNX and run with TensorRT FP16 on the Jetson.

## Training data

| Dataset | What it adds |
|---|---|
| [DUT Anti-UAV](https://github.com/wangdongdut/DUT-Anti-UAV) | Drones seen from the ground |
| [Det-Fly](https://github.com/Jake-WU/Det-Fly) | Multirotors seen from another drone |
| [NPS-Drones](https://engineering.purdue.edu/~bouman/UAV_Dataset/) | Fixed-wing drones seen from an aircraft |
| COCO (birds, planes, kites) | Things that look like drones but aren't |

## Results

Test results will be published here once the detector repository is public.

## Next steps

- Measure the real frame rate on the Jetson Nano. Without it we don't know if the detector is fast enough on board.
- Compare newer YOLO versions against the current model.
