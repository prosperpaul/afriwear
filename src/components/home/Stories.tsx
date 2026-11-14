import Image from 'next/image';
import { Mail } from 'lucide-react';
import { mailto } from '@/data/site';

// Short editorial teasers. Full articles will live on a Stories page later.
const lead = {
  image: '/images/home/story-kente.jpg',
  alt: 'Hands working a wooden loom, weaving gold and black patterned cloth',
  place: 'Bonwire, Ashanti Region · Ghana',
  title: 'Kente: The Cloth of Kings',
  body: [
    'Kente is woven on narrow horizontal looms, strip by strip, then sewn together into a single cloth. In towns like Bonwire in Ghana’s Ashanti Region, the craft has been handed down through families for generations.',
    'Once reserved for royalty, every Kente pattern has a name, and many carry proverbs. Colours carry meaning too: gold for wealth and status, green for growth and renewal, blue for peace and harmony.',
  ],
};

const companions = [
  {
    image: '/images/home/story-indigo.jpg',
    alt: 'Dyer working at a deep indigo dye pit',
    label: 'Ancient pigments · Nigeria',
    title: 'The Indigo Dye Pits of Kano',
    text: 'The Kofar Mata dye pits in Kano are said to date back to 1498, making them among the oldest still in use in Africa. Dyers still work with natural indigo, ash and potash.',
  },
  {
    image: '/images/home/story-tilet.jpg',
    alt: 'Close-up of colourful hand-woven Ethiopian border embroidery',
    label: 'Heritage craft · Ethiopia',
    title: 'Habesha Kemis and the Art of Tibeb',
    text: 'The Habesha Kemis is a long white cotton dress finished with tibeb: hand-woven borders of bright patterns, worn for holidays, weddings and church.',
  },
];

export default function Stories() {
  return (
    <section id="stories" className="scroll-mt-24 w-full px-margin-mobile lg:px-margin py-space-xl bg-surface">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-8 h-[2px] bg-secondary-container" />
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-bold">
            Culture & craft
          </span>
        </div>
        <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mb-space-xl">
          Stories Behind the Wear
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-stretch">
          <article className="lg:col-span-7 bg-surface-container rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="relative w-full aspect-[16/10] bg-surface-container-high">
              <Image src={lead.image} alt={lead.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-inverse-surface/85 backdrop-blur-md text-surface font-label-sm text-label-sm">
                Featured story
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mb-2">
                {lead.place}
              </p>
              <h3 className="font-headline-md text-headline-md md:text-headline-lg text-on-surface leading-tight mb-4">
                {lead.title}
              </h3>
              {lead.body.map((p) => (
                <p key={p.slice(0, 20)} className="font-body-md text-body-md text-on-surface-variant mb-4 last:mb-0">
                  {p}
                </p>
              ))}
            </div>
          </article>

          <div className="lg:col-span-5 flex flex-col gap-space-lg">
            {companions.map((s) => (
              <article
                key={s.title}
                className="bg-surface-container-low rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row gap-5"
              >
                <div className="relative w-full sm:w-40 aspect-square sm:aspect-auto sm:min-h-[160px] rounded overflow-hidden shrink-0 bg-surface-container-high">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 640px) 160px, 100vw" className="object-cover" />
                </div>
                <div>
                  <span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">
                    {s.label}
                  </span>
                  <h3 className="font-headline-sm text-[20px] text-on-surface font-semibold mt-1 mb-2 leading-snug">
                    {s.title}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{s.text}</p>
                </div>
              </article>
            ))}

            <div className="rounded-2xl p-6 bg-inverse-surface text-inverse-on-surface flex items-center justify-between gap-4 shadow-md">
              <div>
                <span className="font-label-sm text-label-sm text-secondary-fixed uppercase tracking-wider font-bold">
                  Have a story to share?
                </span>
                <p className="font-body-sm text-body-sm text-surface-container-low mt-1">
                  Artisans and families: tell us about the craft behind your garments.
                </p>
              </div>
              <a
                href={mailto('A story for AfriWear')}
                aria-label="Email us your story"
                className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
              >
                <Mail size={22} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
