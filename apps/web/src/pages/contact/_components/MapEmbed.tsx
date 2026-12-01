/* oxlint-disable react/iframe-missing-sandbox */
// Style
import "./MapEmbed.css";

type MapEmbedProps = {
  src: string;
  title: string;
};

export function MapEmbed({ src, title }: MapEmbedProps) {
  return (
    <div className="map-embed">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        sandbox="allow-scripts allow-same-origin allow-popups"
        allowFullScreen
      />
    </div>
  );
}
