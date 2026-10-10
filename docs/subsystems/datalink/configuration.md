# Configuration

What to set on the Raspberry Pi so it takes its video from the network, and how to build the patched binaries.

## Enabling the video source

A configuration file switches it on. While that file exists the Pi reports an IP camera even with nothing attached, boots as a vehicle, and starts no local capture program. Delete it and normal camera detection returns.

Two locations work:

| Path | When to use it |
|---|---|
| `/home/pi/ruby/config/ip_camera.conf` | Normal. Needs a shell on the Pi |
| `/boot/ip_camera.conf` | A board with no network and no login yet |

The config folder is checked first, the boot partition second. The boot partition is FAT, so it can be written from any computer by moving the SD card, which is how a new Pi is set up before it has ever been reachable. A file left on the boot partition never shadows one placed properly in the config folder.

## Keys

```
video_port=5600
control_port=5601
#remote_ip=192.168.10.2
```

| Key | Default | Meaning |
|---|---|---|
| `video_port` | `5600` | UDP port for the incoming RTP video |
| `control_port` | `5601` | UDP port for encoder control |
| `remote_ip` | learned | Address of the encoder |

Leaving `remote_ip` out makes the Pi learn the encoder's address from the first video packet it receives. Set it when the vehicle should be able to configure the encoder before the stream starts.

Lines beginning with `#` are ignored, and values must not have trailing spaces.

## Vehicle mode

A Pi with no camera boots as a ground station. The configuration file above is normally enough to make it report a camera and therefore boot as a vehicle, but an empty file named `forcevehicle` on the boot partition settles it regardless.

Note that changing between vehicle and ground station makes RubyFPV erase its configuration folder and start again.

## Building

The binaries are built on the Pi itself. Raspbian carries everything needed, including the pcap and wiringPi libraries.

```bash
make vehicle
```

Build serially. Three parallel compilers exhaust the memory of a Pi 3B, which has no swap by default, and the compiler crashes partway through with an internal error rather than a clear message.

## Installing

The build produces eleven binaries. Replacing all of them keeps the vehicle side at one version.

Copy each to a temporary name and rename it into place. Writing directly over a running executable fails, while a rename succeeds even while the old binary is still executing.

```bash
cp ruby_start /home/pi/ruby/ruby_start.new
mv /home/pi/ruby/ruby_start.new /home/pi/ruby/ruby_start
```

Keep the originals. Reverting is then a matter of renaming them back.

## Checking it worked

The logs are in `/home/pi/ruby/logs`. A healthy start shows the configuration file being found, the socket opening, the encoder address being learned and a data rate line every ten seconds:

```
[Hardware] IP camera config file (/boot/ip_camera.conf) is present. Using IP/Ethernet video source.
[VideoSourceUDP] Opened read socket on port 5600 for reading video stream.
[VideoSourceUDP] Detected remote encoder address: 192.168.10.2
[VideoSourceUDP] Start receiving data (H264/H265 stream) from IP camera
```

If the vehicle has no radio interface fitted, the router stops before any of this and the socket never opens.
