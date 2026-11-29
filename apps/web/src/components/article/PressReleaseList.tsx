// Style
import "./PressReleaseList.css";
// Components
import { buttonClass } from "@/components";
// Utils
import { formatDate } from "@/lib";
import type { PressRelease } from "@/types";

type PressReleaseListProps = {
  items: ReadonlyArray<PressRelease>;
};

export function PressReleaseList({ items }: PressReleaseListProps) {
  return (
    <ul className="press-list">
      {items.map((item) => (
        <li key={item.id} className="press-list__item">
          <div className="press-list__copy">
            <time className="press-list__date" dateTime={item.releaseDate}>
              {formatDate(item.releaseDate)}
            </time>
            <h3 className="press-list__title">{item.title}</h3>
            {item.summary && <p>{item.summary}</p>}
          </div>
          <a
            className={buttonClass({ variant: "secondary", size: "sm" })}
            href={item.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Unduh PDF
          </a>
        </li>
      ))}
    </ul>
  );
}
