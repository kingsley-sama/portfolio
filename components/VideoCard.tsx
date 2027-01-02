"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  /** URL of the mp4 (in /public or on a CDN). Leave out until the video exists. */
  src?: string;
  /** Optional smaller WebM version; browsers that support it load it instead of the mp4. */
  webm?: string;
  /** Image for the thumbnail. Leave out to use the designed workflow cover. */
  poster?: string;
  title: string;
  caption?: string;
  duration?: string;
};

export default function VideoCard({ src, webm, poster, title, caption, duration }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="video-card">
      <div className="video-frame">
        {playing && src ? (
          <video poster={poster} controls autoPlay playsInline preload="none">
            {webm && <source src={webm} type="video/webm" />}
            <source src={src} type="video/mp4" />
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
            {poster ? (
              <Image
                className="video-poster"
                src={poster}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 700px"
                priority
              />
            ) : (
              <VideoCover comingSoon={!src} />
            )}
            <span className="video-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            </span>
            {(src || poster) && (
              <span className="video-badge">{src ? duration : "Video coming soon"}</span>
            )}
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

const STEPS = [
  { label: "Trigger", icon: <path d="M13 2 4 14h7l-1 8 9-12h-7z" /> },
  {
    label: "Data",
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
  },
  {
    label: "AI",
    icon: (
      <>
        <rect x="4" y="8" width="16" height="12" rx="3" />
        <path d="M12 4v4M9 14h.01M15 14h.01" />
      </>
    ),
  },
  { label: "Route", icon: <path d="M3 12h6l5-6h7M9 12l5 6h7" /> },
  { label: "Done", icon: <path d="m5 12 5 5 9-10" /> },
];

/** Thumbnail with no photo: a small workflow on a dotted canvas, in the site's black and white. */
function VideoCover({ comingSoon }: { comingSoon: boolean }) {
  return (
    <span className="video-cover" aria-hidden="true">
      <span className="vc-flow">
        {STEPS.map((step, i) => (
          <span className="vc-step" key={step.label}>
            {i > 0 && <span className="vc-edge" />}
            <span className="vc-node">
              <svg viewBox="0 0 24 24">{step.icon}</svg>
            </span>
            <span className="vc-label">{step.label}</span>
          </span>
        ))}
      </span>
      <span className="vc-text">
        <span className="vc-kicker">
          kingsley.okpo · {comingSoon ? "video coming soon" : "90 sec"}
        </span>
        <span className="vc-title">Automation, explained.</span>
      </span>
    </span>
  );
}
