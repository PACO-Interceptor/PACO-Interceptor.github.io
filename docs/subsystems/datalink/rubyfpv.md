# RubyFPV fork

[RubyFPV](https://github.com/RubyFPV/RubyFPV) is the digital video link. It is open source, runs on a Raspberry Pi, and already solves the parts that are hard and dull: the radio, error correction, adaptive bitrate, retransmissions and a ground station that shows the picture with an OSD.

Writing that again was never sensible. But RubyFPV makes one assumption that does not fit the interceptor.

## The problem

RubyFPV owns the camera. It reads video from a Raspberry Pi CSI camera or from an OpenIPC sensor, and there is no third option.

On the interceptor the camera is on the Jetson, because that is where the detector needs it, and the video arrives at the Pi already encoded. RubyFPV defines a camera type for an IP camera and even offers it in the menu, but nothing is implemented behind it.

So the choice was to bridge the video into a shape RubyFPV already accepts, or to teach it a new source. Bridging means decoding and re-encoding on the Pi, which costs latency and image quality on a board that has neither to spare. Teaching it a new source keeps one encode for the whole chain.

## What was added

A video source that receives H.264 or H.265 as RTP over UDP and hands the frames to the router exactly as the OpenIPC backend does. Everything downstream is untouched: the same error correction, the same adaptive video, the same ground station.

| Added | Where |
|---|---|
| UDP video source backend | `code/r_vehicle/video_source_udp.cpp` |
| Dispatch for the new source | `code/r_vehicle/video_sources.cpp` |
| Camera detection and model predicate | `code/base/hardware_camera.cpp`, `code/base/models.cpp` |

The RTP read and NAL assembly loop is shared with the OpenIPC backend rather than copied, so the two cannot drift apart.

The vehicle starts no local capture program when this source is active. It opens a socket and waits.

## Encoder control

Adaptive video is the reason the link survives a bad moment: when the radio degrades, the vehicle lowers the bitrate rather than dropping frames. That only works if the vehicle can reach the encoder, and here the encoder is on the Jetson, across the network.

So the settings travel back as one-line JSON on UDP port `5601`.

| Message | Meaning |
|---|---|
| `{"bitrate_bps":6000000}` | Target bitrate. Sent often, driven by adaptive video |
| `{"keyframe_ms":200}` | Keyframe interval |
| `{"qp_delta":-2}` | I/P quantisation delta |
| `{"fps":60}` | Target framerate |
| `{"request_idr":1}` | Emit a keyframe now |
| `{"ping":123456}` | Health check, answered with `{"pong":123456}` |

The encoder's address comes from the configuration, or is learned from the source address of the incoming video. When it is learned late, every setting is sent again, so an encoder that starts after the vehicle still ends up configured.

Anything the encoder cannot do it should log and ignore. `qp_delta` in particular has no direct equivalent on every encoder.

## Camera detection

A Raspberry Pi with no camera attached reports no camera, and RubyFPV then refuses to start video at all. It also boots as a ground station rather than a vehicle, since a board with no camera is assumed to be the operator's end.

Detection was changed so that the presence of a configuration file is enough to report an IP camera. That one file makes the Pi report a camera, boot as a vehicle, and open the network video source. See [Configuration](/subsystems/datalink/configuration).

## Status

The code builds and is installed on the aircraft Pi, and camera detection is confirmed working on the hardware: with the configuration file present and no camera attached, the vehicle reports `Vehicle has camera? Yes` and identifies itself as a vehicle.

Beyond that nothing is proven. The router stops before starting video if no radio interface is present, which is the current state of the aircraft, so the socket has never opened and no frame has been received. The RTP parsing, the NAL assembly and the control channel are all untested against a real stream.

## Repository

The fork is at [PACO-Interceptor/RubyFPV](https://github.com/PACO-Interceptor/RubyFPV). The changes are on the `vehicle-udp-video-source` branch, on top of RubyFPV 11.8.

RubyFPV is released under the Ruby Licence, which is not an OSI licence. It requires the copyright and developer information to be preserved in the source, in binaries and in the user interface, and it places restrictions on use. Those terms carry over to this fork.
