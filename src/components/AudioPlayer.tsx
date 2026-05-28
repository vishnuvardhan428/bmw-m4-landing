"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function AudioPlayer() {
  const audioRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const handleInteraction = () => {
      if (!hasInteracted && audioRef.current) {
        // Unmute and play on first interaction if we want to
        // For better UX, we'll start playing but keep it muted until they click the sound button,
        // OR we can unmute it immediately on first click/scroll. Let's unmute on first click anywhere,
        // but since scrolling is also interaction, maybe just start playing muted.
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
        setIsPlaying(true);
        setHasInteracted(true);
      }
    };

    window.addEventListener("click", handleInteraction, { once: true });
    window.addEventListener("scroll", handleInteraction, { once: true });
    window.addEventListener("touchstart", handleInteraction, { once: true });

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("scroll", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
    };
  }, [hasInteracted]);

  const toggleMute = () => {
    if (audioRef.current) {
      const nextMuted = !isMuted;
      audioRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      
      // If it wasn't playing yet, start it
      if (!isPlaying) {
        audioRef.current.play().catch(e => console.log(e));
        setIsPlaying(true);
        setHasInteracted(true);
      }
    }
  };

  return (
    <>
      {/* We use video tag hidden because sometimes mp4 is better supported in video tags for playing */}
      <video
        ref={audioRef}
        src="/audio.mp4"
        loop
        playsInline
        muted={isMuted}
        className="hidden"
      />
      
      <button
        onClick={toggleMute}
        className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-[rgba(10,10,12,0.6)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] text-white hover:bg-[rgba(255,255,255,0.1)] transition-all flex items-center justify-center group"
        aria-label={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
        ) : (
          <Volume2 className="w-6 h-6 text-[var(--bmw-cyan)] group-hover:text-white transition-colors" />
        )}
      </button>
    </>
  );
}
