import SequencePlayer from "@/components/SequencePlayer";
import StorySections from "@/components/StorySections";
import AudioPlayer from "@/components/AudioPlayer";

export default function Home() {
  return (
    <main className="relative">
      <AudioPlayer />
      {/* 
        SequencePlayer is fixed and handles the canvas rendering behind everything.
      */}
      <SequencePlayer />
      
      {/* 
        StorySections creates the long scrollable area and overlays the animated text.
      */}
      <StorySections />
    </main>
  );
}
