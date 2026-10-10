# Hardware

::: warning Draft
Part list, wiring and photos are still to be added.
:::

## Airframe and autopilot

The interceptor is a multirotor running PX4. In simulation we use PX4's `x500` model for both the interceptor and the target.

## Companion computer

A Jetson Nano 4 GB runs the detector next to the autopilot. The model is exported to ONNX and turned into a TensorRT engine on the Jetson itself, because engines can't be copied between devices.

## Video link

The link that sends the camera feed to the ground is still being chosen.

## Recovery system

A parachute recovery system is in design.
