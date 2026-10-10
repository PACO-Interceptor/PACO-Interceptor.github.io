# Video pipeline

How a frame gets from the camera to the operator's screen, and what constrains each step.

## Stages

| Stage | Where | What happens |
|---|---|---|
| Capture | Jetson Nano | Frames from the camera |
| Detection | Jetson Nano | YOLO finds the target. See [Vision](/subsystems/vision) |
| Encoding | Jetson Nano | H.264, hardware encoder |
| Packetising | Jetson Nano | RTP, payload at most `1400 bytes` |
| Transport | Ethernet | UDP to the Raspberry Pi, port `5600` |
| Parsing | Raspberry Pi | RTP reassembled into NAL units |
| Radio | Raspberry Pi | RubyFPV adds error correction and transmits |
| Display | Ground station | RubyFPV decodes and shows the image |

The Jetson encodes once and the Pi never decodes. The Pi treats the stream as opaque video, exactly as it would treat the output of a camera it owned, which is what keeps the rest of RubyFPV unchanged.

## Packet size

RTP packets must stay at or under `1400 bytes` of payload.

The vehicle reads into a `1500 byte` buffer and truncates anything longer, which corrupts the frame and appears in the log as `Read too much data`. There is no fragmentation and no recovery; the frame is simply wrong.

The encoder's packetiser has to be told. In GStreamer that is `mtu=1400` on `rtph264pay`.

## Network

The Jetson and the Pi sit on a dedicated Ethernet link, separate from any other network, with static addresses:

| Device | Address |
|---|---|
| Raspberry Pi | `192.168.10.1` |
| Jetson Nano | `192.168.10.2` |

A direct cable has no DHCP server, so both ends are configured statically. The Pi listens on all its interfaces, so only the addressing has to agree.

## Latency

The requirement is under `100 ms` between vehicle and ground station (`plat_LLRs_COMMS_EXT03`).

This has not been measured. The Ethernet hop should contribute very little, well under a frame interval. The encoder and the radio are expected to dominate, and the keyframe interval matters too, because a lost keyframe costs the decoder everything until the next one.

The intended method is a stopwatch on screen filmed by the camera, which measures the whole chain end to end rather than any one stage.

## When the stream stops

The vehicle watches for silence and reacts on its own.

| After | The vehicle |
|---|---|
| `3 s` without video | Raises a capture alarm on the ground station and asks the encoder for a keyframe |
| `10 s` without video | Closes and reopens its socket, then resends every encoder setting |

The second case covers the encoder being restarted underneath it. Neither case restarts the vehicle, because unlike a local camera there is no capture process to restart.
