import React from "react";
import { pujaVideos } from "@/data/videos";

export function PujaVideoGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {pujaVideos.map((video) => (
        <div
          key={video.id}
          className="bg-[#f4ebd9] border-[1.5px] border-[#d4c2a5] rounded-2xl overflow-hidden shadow-[0_10px_25px_rgba(139,90,43,0.08)]"
        >
          {/* #t=0.1 makes browsers show the first frame as a thumbnail */}
          <video
            src={`${video.videoUrl}#t=0.1`}
            controls
            playsInline
            preload="metadata"
            className="w-full aspect-video bg-black"
            aria-label={`${video.title} video`}
          />
          <div className="p-4 text-center">
            <h3 className="text-base sm:text-lg font-bold font-serif text-[#7b1828] mb-1">
              {video.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#5a4a3a] leading-relaxed">
              {video.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
