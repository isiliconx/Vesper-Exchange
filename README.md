# Vesper Exchange

![Vesper Exchange station sign: Night Service](docs/station-sign.svg)

*A city block after dark. Three levels below the crosswalk, another train is already passing underneath.*

![An overhead view of Vesper Exchange showing the warm street and the cool-lit subway levels](Vesper-Exchange-Preview.jpg)

**[Open the live diorama](https://isiliconx.github.io/Vesper-Exchange/)** · **[Download the offline diorama](../../raw/main/Vesper-Exchange.html)** · **[Get the editable project ZIP](../../raw/main/Vesper-Exchange-Source.zip)** · **[See the platform close-up](qa/platform.png)**

## Take the night service

| Level | What to watch |
| :--- | :--- |
| **00 · Street** | Warm storefronts, buses and taxis, and cars held at the crosswalk while pedestrians cross. |
| **−01 · Concourse** | Stairs and working escalators carry riders down to the ticket hall and turnstiles. |
| **−02 · North Line** | Headlights arrive before the train. The doors slide open, riders step out, and the next group boards. |
| **−03 · River Line** | A second train crosses below the main platform, at right angles to it. |

Choose **Platform** for the passenger exchange or **Deep line** to follow the lower train. The city repeats every **64 seconds**. The camera is independent, so you can stay at one level through the entire cycle. The soil strata, pipes, and cables are easiest to see from the reverse angle.

## Open the diorama

Download **Vesper-Exchange.html** and open it in a WebGL-capable browser. It runs offline without an install. Or, from the repository or unzipped project, run:

```sh
python3 run.py
```

On Windows, use `py run.py`. The launcher opens the local viewer; stop it with **Ctrl+C**. To open it on a phone, serve the HTML with a static server rather than relying on an in-app file preview.

**Drag** to orbit 360°; **scroll or pinch** to zoom. The slow orbit resumes after roughly 4.3 seconds of inactivity while playback is on. Focus the scene for arrow keys, **+ / −**, **Home** to reset, and **Space** to pause. Reduced Motion starts it paused.

## Behind the cutaway

No downloaded textures, images, or models are used in the diorama. Geometry, signage, surface textures, and moving crowds are generated in JavaScript. The vendored Three.js r160 renderer carries its [MIT license](vendor/THREE-LICENSE.txt).

- **`01-core.js` and `02-structure.js`**: rendering, materials, platforms, stairs, and escalators.
- **`03-city.js` and `03b-detail.js`**: streetscape, facades, and storefronts.
- **`04-service.js`**: trains, doors, passengers, road traffic, and signals.
- **`04b-lighting.js` and `04c-portals.js`**: lighting, cross-section details, and tunnel portals.
- **`05-camera.js` and `template.html`**: controls, views, and interface.

Run `python3 build.py` to rebuild the standalone HTML. See the [QA captures and checks](qa/) for alternate views, a portrait viewport, and interaction tests. Touch input was tested in a phone emulator, not on a physical handset.
