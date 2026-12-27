import { Button } from '@/components/atoms';

interface CalloutCardProps {
  title: string;
  text: string;
  href: string;
  linkLabel: string;
}

/** Card that sends the visitor to another page of the site. */
export function CalloutCard({ title, text, href, linkLabel }: CalloutCardProps) {
  return (
    <div className="reveal">
      <div className="glass-card callout-card">
        <div>
          <h3 className="callout-card__title">{title}</h3>
          <p className="callout-card__text">{text}</p>
        </div>
        <Button variant="secondary" href={href} className="callout-card__link">
          {linkLabel}
        </Button>
      </div>
    </div>
  );
}
