// Overline + title + optional intro, as used by every home page section.
export default function SectionHeading({
  overline,
  title,
  intro,
  tone = 'primary',
}: {
  overline: string;
  title: string;
  intro?: string;
  tone?: 'primary' | 'secondary';
}) {
  const color = tone === 'primary' ? 'text-primary' : 'text-secondary';
  const bar = tone === 'primary' ? 'bg-primary-container' : 'bg-secondary-container';
  return (
    <div className="max-w-xl">
      <div className="flex items-center gap-2 mb-2">
        <span className={`w-8 h-[2px] ${bar}`} />
        <span className={`font-label-sm text-label-sm uppercase tracking-widest font-bold ${color}`}>
          {overline}
        </span>
      </div>
      <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface">
        {title}
      </h2>
      {intro && <p className="font-body-md text-body-md text-on-surface-variant mt-2">{intro}</p>}
    </div>
  );
}
