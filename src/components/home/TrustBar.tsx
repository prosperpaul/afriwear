import { BadgeCheck, Globe2, BookOpen, MessageCircleHeart } from 'lucide-react';

const items = [
  {
    icon: BadgeCheck,
    title: 'Verified Artisans',
    text: 'Quality-assured makers and vendors from across the continent.',
    iconClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
  },
  {
    icon: Globe2,
    title: 'All 54 Countries',
    text: 'Traditional wear from every nation in Africa, in one place.',
    iconClass: 'bg-secondary-fixed text-on-secondary-fixed',
  },
  {
    icon: BookOpen,
    title: 'A Story With Every Piece',
    text: 'Learn the history and meaning behind what you wear.',
    iconClass: 'bg-primary-fixed text-on-primary-fixed',
  },
  {
    icon: MessageCircleHeart,
    title: 'Personal Ordering',
    text: 'We confirm every order with you and arrange payment and delivery.',
    iconClass: 'bg-surface-container-highest text-primary',
  },
];

export default function TrustBar() {
  return (
    <section className="w-full bg-surface-container-low px-margin-mobile lg:px-margin py-space-lg shadow-sm">
      <div className="max-w-[1440px] mx-auto">
        <div className="h-1 rounded-full overflow-hidden kente-strip mb-space-lg" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {items.map(({ icon: Icon, title, text, iconClass }) => (
            <div
              key={title}
              className="flex items-start gap-4 p-4 rounded bg-surface shadow-sm transition-transform hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${iconClass}`}>
                <Icon size={24} />
              </div>
              <div>
                <h3 className="font-headline-sm text-[17px] leading-snug text-on-surface font-semibold">
                  {title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
