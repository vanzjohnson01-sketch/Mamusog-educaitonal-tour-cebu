interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="max-w-2xl">
      <p className="animated-underline w-fit text-sm font-medium text-accent">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mt-2 text-4xl font-semibold tracking-tight text-balance md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg text-muted text-pretty">{description}</p>}
    </header>
  );
}
