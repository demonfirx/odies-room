# Odie's Room

**One Odie. Five departments.** A small 3D room in Tokyo, right beside the train tracks. Knock, come in and touch everything: the books are my work in IT, projects, design, hiring and video.

**Visit: https://demonfirx.github.io/odies-room/**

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

Inspired by [Room 07 by Meng To](https://mengto.com/). The models and sounds were made new, with code. The material images were made with ChatGPT. The page turning motion uses the `build-readable-3d-books` skill from [MengTo/Skills](https://github.com/MengTo/Skills) (MIT license). Weather data comes from [Open-Meteo](https://open-meteo.com/). The CV uses the [Archivo](https://github.com/Omnibus-Type/Archivo) typeface (OFL). Built with [Three.js](https://threejs.org/).
