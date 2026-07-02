import { ShieldCheck, Truck, Heart, Globe2 } from 'lucide-react';

const features = [
  { icon: ShieldCheck, title: 'Verified Vendors', text: 'Quality-assured artisans' },
  { icon: Globe2, title: 'Pan-African', text: 'Styles from 7+ countries' },
  { icon: Heart, title: 'Cultural Heritage', text: 'Every piece tells a story' },
  { icon: Truck, title: 'Nationwide Delivery', text: 'Reliable local logistics' },
];

export default function TrustBar() {
  return (
    <div className="bg-sand border-y border-espresso/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-3">
            <div className="shrink-0 w-11 h-11 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center">
              <Icon size={20} />
            </div>
            <div className="leading-tight">
              <p className="font-semibold text-espresso text-sm">{title}</p>
              <p className="text-xs text-espresso/60">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
