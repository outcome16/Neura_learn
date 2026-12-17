import { useEffect, useRef, useState } from "react";
import { useRAG } from "./useRAG";

// Captures one small frame every `intervalMs` (paper: 8 s), sends it to the LOCAL
// backend, keeps only the returned score. The frame is never stored client-side.
// There is deliberately NO random fallback: if scoring fails, score stays null.
export function useAttention(enabled, intervalMs = 8000) {
  const { attentionScore } = useRAG();
  const [score, setScore] = useState(null);
  const [error, setError] = useState(null);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    let stream; let timer; let stopped = false;
    const canvas = document.createElement("canvas");
    canvas.width = 320; canvas.height = 240;

    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 } });
        const v = document.createElement("video");
        v.srcObject = stream; v.muted = true; await v.play();
        videoRef.current = v;
        timer = setInterval(async () => {
          if (stopped) return;
          canvas.getContext("2d").drawImage(v, 0, 0, 320, 240);
          const res = await attentionScore(canvas.toDataURL("image/jpeg", 0.7));
          if (res.error) setError(res.error); else { setError(null); setScore(res); }
        }, intervalMs);
      } catch (e) { setError(String(e)); }
    })();

    return () => {
      stopped = true; clearInterval(timer);
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };
  }, [enabled, intervalMs]); // eslint-disable-line

  return { score, error };
}
