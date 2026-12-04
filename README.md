# Music Folder

An original synthesized celesta/music-box rendition of *Happy Birthday* is already included at:

```
public/music/birthday-theme.wav
```

To replace it with your own track, put an MP3, WAV, or OGG file in this folder and update `music.src` in `src/config/config.js`:

```js
music: {
  src: "/music/birthday-theme.wav",
  title: "Happy Birthday — Music Box",
  autoPlayOnFinale: true,
  startVolume: 0.55,
}
```
