import { Tag, Button } from '@/components/atoms';

const ArrowUpRightIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17L17 7M7 7h10v10" />
  </svg>
);

interface ShowcaseCardProps {
  period: string;
  title: string;
  subtitle: string;
  description: string[];
  tags: string[];
  index: number;
  link?: string;
  linkLabel?: string;
}

export function ShowcaseCard({
  period,
  title,
  subtitle,
  description,
  tags,
  index,
  link,
  linkLabel,
}: ShowcaseCardProps) {
  return (
    <div className={`reveal reveal-s${index}`}>
      <div
        className="glass-card"
        style={{ padding: '2.5rem 3rem', position: 'relative', overflow: 'hidden' }}
      >
        <div className="gradient-top-border" />

        <div className="sc-header">
          <div>
            <p className="text-meta" style={{ marginBottom: '0.35rem' }}>
              {period}
            </p>
            <h3 className="gradient-text sc-title">{title}</h3>
            <p className="sc-subtitle">{subtitle}</p>
          </div>
        </div>

        <div className="divider" style={{ marginBottom: '1.5rem' }} />

        <ul className="bullet-list bullet-list--lg" style={{ marginBottom: '1.75rem' }}>
          {description.map((item, i) => (
            <li key={i} className="bullet-list__item">
              <span className="bullet-list__dot bullet-list__dot--cyan" />
              {item}
            </li>
          ))}
        </ul>

        <div className="sc-tags" style={{ marginBottom: link ? '1.75rem' : 0 }}>
          {tags.map(tag => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        {link && (
          <Button variant="primary" href={link} target="_blank">
            {linkLabel}
            <ArrowUpRightIcon />
          </Button>
        )}
      </div>
    </div>
  );
}
