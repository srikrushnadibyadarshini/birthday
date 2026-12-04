import { useCallback, useEffect, useRef, useState } from "react";
import config from "../config/config.js";

/**
 * useMusicPlayer
 * Manages a single <audio> element for the site-wide background music.
 * Syncs play/pause/mute state with native media events so mobile and
 * desktop controls stay accurate even if playback is paused externally.
 */
export function useMusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = new Audio(config.music.src);
    audio.loop = true;
    audio.volume = config.music.startVolume ?? 0.55;
    audio.preload = "auto";
    audio.setAttribute("playsinline", "true");

    const onReady = () => setReady(true);
    const onError = () => setReady(false);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onVolumeChange = () => setIsMuted(audio.muted || audio.volume === 0);

    audio.addEventListener("canplaythrough", onReady);
    audio.addEventListener("error", onError);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("volumechange", onVolumeChange);
    audioRef.current = audio;

    return () => {
      audio.removeEventListener("canplaythrough", onReady);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("volumechange", onVolumeChange);
      audio.pause();
      audio.src = "";
    };
  }, []);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, play, pause]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, []);

  return {
    isPlaying,
    isMuted,
    ready,
    title: config.music.title,
    play,
    pause,
    togglePlay,
    toggleMute,
  };
}
