import { Link } from "react-router-dom";
// Style
import "./NewsCard.css";
// Components
import { Badge, Skeleton } from "@biaslayar/components";
import { Card, CardBody, CardMedia } from "@biaslayar/components";
// Utils
import { formatDate, formatDateParts } from "@biaslayar/lib";
import { NEWS_KIND_LABEL, type NewsSummary } from "@biaslayar/types";

type NewsCardProps = {
  item: NewsSummary;
};

export function NewsCard({ item }: NewsCardProps) {
  const stamp = formatDateParts(item.publishedAt);

  return (
    <Card as="article" interactive reveal className="news-card">
      <CardMedia
        src={item.coverUrl}
        alt={item.coverAlt ?? ""}
        fallback={
          <div className="news-card__art" aria-hidden="true">
            <span className="news-card__art-label">
              {NEWS_KIND_LABEL[item.kind]}
            </span>
          </div>
        }
      >
        <Badge className="news-card__tag">
          {item.categoryName ?? NEWS_KIND_LABEL[item.kind]}
        </Badge>
        <div className="news-card__stamp" aria-hidden="true">
          <span className="news-card__day">{stamp.day}</span>
          <span className="news-card__month">{stamp.month}</span>
        </div>
      </CardMedia>
      <CardBody>
        <div className="news-card__meta">
          <span className="news-card__kind">{NEWS_KIND_LABEL[item.kind]}</span>
          <time className="news-card__date" dateTime={item.publishedAt}>
            {formatDate(item.publishedAt)}
          </time>
        </div>
        <h3 className="news-card__title">
          <Link to={`/kegiatan/${item.slug}`} className="news-card__link">
            {item.title}
          </Link>
        </h3>
        {item.summary && <p className="news-card__summary">{item.summary}</p>}
        <span className="news-card__more" aria-hidden="true">
          Baca selengkapnya
        </span>
      </CardBody>
    </Card>
  );
}

export function NewsCardSkeleton() {
  return (
    <Card>
      <Skeleton height="11rem" />
      <CardBody>
        <Skeleton width="40%" height="1.25rem" />
        <Skeleton height="1.5rem" />
        <Skeleton width="80%" height="1rem" />
      </CardBody>
    </Card>
  );
}
