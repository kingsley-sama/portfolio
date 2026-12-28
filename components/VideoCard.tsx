"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  /** Path to an mp4 in /public (e.g. "/video/intro.mp4"). Leave out until the video exists. */
  src?: string;
  poster: string;
  title: string;
  caption?: string;
  duration?: string;
};

export default function VideoCard({ src, poster, title, caption, duration }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="video-card">
      <div className="video-frame">
        {playing && src ? (
          <video src={src} poster={poster} controls autoPlay playsInline preload="none">
            Your browser can&apos;t play this video.
          </video>
        ) : (
          <button
            type="button"
            className="video-thumb"
            onClick={() => setPlaying(true)}
            disabled={!src}
            aria-label={src ? `Play: ${title}` : `${title} (coming soon)`}
          >
            <Image
              className="video-poster"
              src={poster}
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 700px"
              priority
            />
            <span className="video-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            </span>
            <span className="video-badge">{src ? duration : "Video coming soon"}</span>
          </button>
        )}
      </div>
      <figcaption>
        <b>{title}</b>
        {caption && <span>{caption}</span>}
      </figcaption>
    </figure>
  );
}
