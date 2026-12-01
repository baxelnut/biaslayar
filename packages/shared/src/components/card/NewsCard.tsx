import { Link } from "react-router-dom";
// Style
import "./NewsCard.css";
// Components
import { Badge, Skeleton } from "@biaslayar/components";
import { Card, CardBody, CardMedia } from "@biaslayar/components";
// Utils
import { formatDate } from "@biaslayar/lib";
import { NEWS_KIND_LABEL, type NewsSummary } from "@biaslayar/types";

type NewsCardProps = {
  item: NewsSummary;
};

export function NewsCard({ item }: NewsCardProps) {
  return (
    <Card as="article" interactive reveal className="news-card">
      {item.coverUrl && (
        <CardMedia src={item.coverUrl} alt={item.coverAlt ?? ""} />
      )}
      <CardBody>
        <div className="news-card__meta">
          <Badge tone="gold">
            {item.categoryName ?? NEWS_KIND_LABEL[item.kind]}
          </Badge>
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
