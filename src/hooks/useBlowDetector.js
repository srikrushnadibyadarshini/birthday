import { useCallback, useEffect, useRef, useState } from "react";

/**
 * useBlowDetector
 * Uses the Web Audio API to listen to the microphone and detect a sustained
 * "blow" (a burst of loud, low-frequency-dominant noise) so the user can blow
 * out birthday candles for real. Falls back gracefully if mic is unavailable.
 */
export function useBlowDetector({ threshold = 0.16, onBlow } = {}) {
  const [isListening, setIsListening] = useState(false);
  const [supported, setSupported] = useState(
    typeof navigator !== "undefined" &&
      !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) &&
      typeof window !== "undefined" &&
      !!(window.AudioContext || window.webkitAudioContext)
  );
  const [permissionDenied, setPermissionDenied] = useState(false);

  const audioCtxRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const analyserRef = useRef(null);
  const triggeredRef = useRef(false);

  const stop = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsListening(false);
    triggeredRef.current = false;
  }, []);

  useEffect(() => () => stop(), [stop]);

  const start = useCallback(async () => {
    if (!supported) return Promise.reject(new Error("unsupported"));
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.6;
      source.connect(analyser);
      analyserRef.current = analyser;

      const data = new Uint8Array(analyser.frequencyBinCount);
      triggeredRef.current = false;
      setIsListening(true);

      const tick = () => {
        analyser.getByteFrequencyData(data);
        const lowBins = data.slice(0, 24);
        const avg = lowBins.reduce((sum, v) => sum + v, 0) / (lowBins.length * 255);

        if (avg > threshold && !triggeredRef.current) {
          triggeredRef.current = true;
          onBlow && onBlow();
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
      return true;
    } catch (err) {
      setPermissionDenied(true);
      setSupported(false);
      return Promise.reject(err);
    }
  }, [supported, threshold, onBlow]);

  return { start, stop, isListening, supported, permissionDenied };
}
