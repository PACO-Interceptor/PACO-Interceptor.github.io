# Datalink

The datalink carries everything between the interceptor and the ground station. The downlink sends telemetry and live video, the uplink carries commands and the operator's confirmations. The mission needs an operator in the loop before any attack, so without this link there is no attack.

Video is the demanding half. The camera and the detector both live on the Jetson Nano, but the radio is driven by a Raspberry Pi running a modified [RubyFPV](/subsystems/datalink/rubyfpv). Ethernet joins the two.

## The chain

| Hop | Carries | Format |
|---|---|---|
| Camera → Jetson | Raw frames | CSI |
| Jetson | Detection and encoding | H.264 |
| Jetson → Raspberry Pi | Encoded video | RTP over UDP, Ethernet |
| Raspberry Pi → ground | Video and telemetry | RubyFPV over 5.8 GHz |
| Ground station | Decoding and display | RubyFPV |

Each stage is described in [Video pipeline](/subsystems/datalink/pipeline).

## Why it is not stock RubyFPV

RubyFPV expects to own the camera. It reads video from a Raspberry Pi CSI camera or from an OpenIPC sensor, and from nothing else.

That does not fit. Our camera is on the Jetson because the detector needs it there, and by the time the video reaches the Pi it is already encoded. Sending raw frames over Ethernet instead is not an option at this resolution and framerate.

So the Pi had to learn to take video from the network. What was added, and why it was done inside RubyFPV rather than alongside it, is in [RubyFPV fork](/subsystems/datalink/rubyfpv).

## Status

| Part | State |
|---|---|
| IP video source | Written, builds, installed on the aircraft Pi |
| Camera detection over the network | Working on hardware |
| Encoder control channel | Written, not exercised |
| Video ingest end to end | Not demonstrated |
| Radio link | Blocked, no Wi-Fi adapter fitted |
| Latency | Not measured |

The vehicle refuses to start its router without at least one radio interface, and the video source only opens once the router is running. So nothing has received a frame yet. Fitting the chosen adapter, a BL-M8812EU2 module (RTL8812EU chip), unblocks both the radio link and the first end-to-end test.
