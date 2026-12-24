# Odie's Room

A small 3D room in Tokyo, right beside the train tracks. It holds my work: IT, projects, design, HR and video.

**Visit: https://demonfirx.github.io/odies-room/**

The video tour, three minutes: https://demonfirx.github.io/odies-room/watch/

The CV page, without 3D: https://demonfirx.github.io/odies-room/cv/

## Things to try

- Knock on the red door and step in.
- Take a book from the shelf and turn its pages.
- Turn the knobs on the oscilloscope and the radio. The radio has three stations.
- Open the laptop to see the projects.
- Find the five hidden cards and work out the password.

Client work is described without client names, and its pictures use sample data.

## Run it on your own computer

```
npm install
npm run dev
```

Then open http://127.0.0.1:5707/

Automated tests use Google Chrome: `node alat/uji.mjs`

## Credits

Inspired by [Room 07 by Meng To](https://mengto.com/). The models and sounds were made new, with code. The material images were made with ChatGPT. The page turning motion uses the `build-readable-3d-books` skill from [MengTo/Skills](https://github.com/MengTo/Skills) (MIT license). The voice in the video is computer-made with [Piper](https://github.com/rhasspy/piper), using the public domain `en_US-bryce` voice. Weather data comes from [Open-Meteo](https://open-meteo.com/). Built with [Three.js](https://threejs.org/).
