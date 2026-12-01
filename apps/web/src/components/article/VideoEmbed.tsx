/* oxlint-disable react/iframe-missing-sandbox */
// Style
import "./VideoEmbed.css";
// Components
import { buttonClass } from "@/components";
// Utils
import type { NewsVideo } from "@/types";

type VideoEmbedProps = {
  video: NewsVideo;
};

export function VideoEmbed({ video }: VideoEmbedProps) {
  return (
    <figure className="video-embed">
      {video.embedUrl ? (
        <div className="video-embed__frame">
          <iframe
            src={video.embedUrl}
            title={video.caption ?? "Video kegiatan"}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-presentation"
            allowFullScreen
          />
        </div>
      ) : (
        <a
          className={buttonClass({ variant: "secondary" })}
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Tonton video
        </a>
      )}
      {video.caption && (
        <figcaption className="video-embed__caption">
          {video.caption}
        </figcaption>
      )}
    </figure>
  );
}
