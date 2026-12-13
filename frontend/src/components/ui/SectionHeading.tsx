import { ArrowRight } from "lucide-react";

interface Props {
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
}

export default function SectionHeading({ title, subtitle, action, onAction }: Props) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        <span className="heading-swoosh" aria-hidden="true" />
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && onAction && (
        <button className="text-link" type="button" onClick={onAction}>
          {action} <ArrowRight size={17} />
        </button>
      )}
    </div>
  );
}
