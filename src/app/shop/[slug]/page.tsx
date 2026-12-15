import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BadgeCheck, MapPin, MessageCircleHeart, Ruler, Sparkles, Truck, Shirt, ChevronDown } from 'lucide-react';
import { sampleProducts, getProductBySlug, relatedProducts } from '@/data/products';
import { regionForCountry } from '@/data/regions';
import { storyFor } from '@/data/garmentStories';
import photoCredits from '@/data/photoCredits.json';

interface PhotoCredit {
  author: string;
  licence: string;
  licenceUrl?: string;
  source: string;
}
const credits: Record<string, PhotoCredit> = photoCredits;
import ProductImage from '@/components/ProductImage';
import ProductPurchase from '@/components/product/ProductPurchase';
import ShopProductCard from '@/components/shop/ShopProductCard';

type Params = { slug: string };

// Build every product page ahead of time.
export function generateStaticParams(): Params[] {
  return sampleProducts.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return {};
  return {
    title: `${product.name} from ${product.country} | AfriWear`,
    description: `${product.description} Authentic ${product.category.toLowerCase()} traditional wear from ${product.country}, $${product.price}.`,
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();

  const region = regionForCountry(product.country);
  const story = storyFor(product.name);
  const related = relatedProducts(product);

  const details = [
    {
      icon: Shirt,
      title: 'Details',
      body: (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            ['Garment', product.name],
            ['Country of origin', product.country],
            ['Region', region?.name ?? '—'],
            ['Category', product.category],
          ].map(([k, v]) => (
            <div key={k} className="p-3 rounded bg-surface">
              <dt className="font-label-sm text-label-sm text-secondary font-bold uppercase">{k}</dt>
              <dd className="text-on-surface font-semibold mt-0.5">{v}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      icon: Ruler,
      title: 'Sizing & fit',
      body: (
        <p>
          Choose a standard size (XS–XXL) or <strong>Made to measure</strong>. Traditional garments
          are often cut generously; open the size guide above for approximate measurements. We
          confirm the fit with you before anything is made or shipped.
        </p>
      ),
    },
    {
      icon: Truck,
      title: 'Ordering & delivery',
      body: (
        <p>
          Add the piece to your bag and tap <strong>Contact to Order</strong>. Your order comes to
          us by email, and we reply to confirm the size, payment and delivery to your country,
          including the delivery cost and timing before you pay.
        </p>
      ),
    },
    {
      icon: Sparkles,
      title: 'Care',
      body: (
        <p>
          Follow the maker&apos;s care instructions. As a rule, hand-woven, hand-dyed and
          embroidered cloth lasts longest when hand-washed in cold water or dry-cleaned, dried in
          the shade and stored folded away from direct sunlight.
        </p>
      ),
    },
  ];

  return (
    <div className="pb-24 md:pb-0">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin pt-space-lg pb-space-md">
        <ol className="flex flex-wrap items-center gap-2 font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">
          <li><Link href="/shop" className="hover:text-primary">Shop</Link></li>
          {region && (
            <>
              <li className="text-outline-variant">/</li>
              <li><Link href={`/shop?region=${region.slug}`} className="hover:text-primary">{region.name}</Link></li>
            </>
          )}
          <li className="text-outline-variant">/</li>
          <li><Link href={`/shop?q=${encodeURIComponent(product.country)}`} className="hover:text-primary">{product.country}</Link></li>
          <li className="text-outline-variant">/</li>
          <li aria-current="page" className="text-primary font-bold">{product.name}</li>
        </ol>
      </nav>

      {/* Image + purchase */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        <div className="lg:col-span-7 lg:sticky lg:top-28">
          <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden bg-surface-container shadow-card">
            <ProductImage src={product.image} name={product.name} className="w-full h-full object-cover" />
            <div className="absolute top-space-md left-space-md flex flex-col items-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-inverse-surface/85 backdrop-blur-md text-surface font-label-sm text-label-sm">
                <BadgeCheck size={14} className="text-secondary-container" /> Authentic {product.country} wear
              </span>
              {region && (
                <span className="px-3 py-1 rounded-full bg-tertiary/90 backdrop-blur-md text-on-tertiary font-label-sm text-label-sm">
                  {region.name}
                </span>
              )}
            </div>
            {product.illustration && (
              <p className="absolute bottom-0 inset-x-0 px-space-md py-space-sm bg-inverse-surface/80 backdrop-blur-md text-surface font-body-sm text-body-sm flex items-start gap-2">
                <Sparkles size={16} className="shrink-0 mt-0.5 text-secondary-container" />
                Illustration. Your piece is handmade to order, so colours and patterns may differ slightly.
              </p>
            )}
          </div>
          {credits[product.slug] && <PhotoCreditLine credit={credits[product.slug]} />}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high font-label-sm text-label-sm text-on-surface">
                <MapPin size={14} className="text-primary" />
                {product.country}
                {region && (
                  <>
                    <span className="text-outline-variant">·</span>
                    <span className="text-secondary">{region.name}</span>
                  </>
                )}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                {product.category}
              </span>
            </div>
            <h1 className="font-display-md-mobile text-display-md-mobile md:font-display-md md:text-display-md text-on-surface tracking-tight mt-1 leading-[1.15]">
              {product.name}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">{product.description}</p>
          </div>

          <div className="p-space-md rounded-2xl bg-surface-container-low shadow-sm flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-display-md text-headline-lg font-bold text-on-surface">${product.price}</span>
              <span className="font-label-lg text-label-lg text-on-surface-variant uppercase">USD</span>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant text-right">
              Delivery cost confirmed with your order
            </span>
          </div>

          <ProductPurchase product={product} />

          <div className="p-space-md rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <MessageCircleHeart size={22} className="text-primary mt-0.5 shrink-0" />
              <div>
                <p className="font-label-md text-label-md font-bold text-on-surface">Personal ordering</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  We confirm every order with you by email: size, payment and delivery to your country.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BadgeCheck size={22} className="text-secondary mt-0.5 shrink-0" />
              <div>
                <p className="font-label-md text-label-md font-bold text-on-surface">Made by verified artisans</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Makers keep 80–85% of every sale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story of this garment */}
      <section className="w-full bg-surface-container-low py-space-xl mt-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
          <div className="max-w-2xl mb-space-lg">
            <span className="font-label-sm text-label-sm font-bold text-secondary tracking-widest uppercase flex items-center gap-2">
              <span className="w-8 h-[2px] bg-secondary" /> The story of this garment
            </span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface mt-2 tracking-tight">
              {story ? story.title : `${product.name} from ${product.country}`}
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">
              {story ? story.intro : product.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
            <article className="lg:col-span-4 p-space-lg rounded-2xl bg-surface shadow-sm">
              <span className="font-display-md text-display-md text-primary-container leading-none">01</span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mt-2 mb-2">Origins</h3>
              {story ? (
                story.origin.map((p) => (
                  <p key={p.slice(0, 24)} className="font-body-md text-body-md text-on-surface-variant mb-3 last:mb-0">
                    {p}
                  </p>
                ))
              ) : (
                <p className="font-body-md text-body-md text-on-surface-variant">
                  This {product.name.toLowerCase()} comes from {product.country}
                  {region ? `, in ${region.name}` : ''}. {region?.blurb}
                </p>
              )}
            </article>

            {region && (
              <Link
                href={`/shop?region=${region.slug}`}
                className="group lg:col-span-4 relative min-h-[320px] rounded-2xl overflow-hidden shadow-sm"
              >
                <Image
                  src={region.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/20 to-transparent" />
                <div className="absolute bottom-0 p-space-lg text-surface">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
                    {region.tag}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm mt-1">Explore {region.name}</h3>
                  <p className="font-body-sm text-body-sm text-surface-container-low mt-1">{region.blurb}</p>
                </div>
              </Link>
            )}

            <article className="lg:col-span-4 p-space-lg rounded-2xl bg-surface shadow-sm">
              <span className="font-display-md text-display-md text-primary-container leading-none">02</span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface mt-2 mb-2">
                {story ? 'When it’s worn' : 'Made for you'}
              </h3>
              {story ? (
                <ul className="space-y-2">
                  {story.occasions.map((o) => (
                    <li key={o} className="flex items-start gap-2 font-body-md text-body-md text-on-surface-variant">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-secondary-container shrink-0" />
                      {o}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Every piece is made by artisans in {product.country}. Choose a standard size or
                  made to measure, and we&apos;ll confirm the details with you before it&apos;s made
                  or shipped.
                </p>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* Details accordions */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin py-space-xl grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
        <div className="lg:col-span-4">
          <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">Good to know</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Details & ordering</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Everything you need before you order.
          </p>
        </div>
        <div className="lg:col-span-8 flex flex-col gap-3">
          {details.map(({ icon: Icon, title, body }, i) => (
            <details key={title} open={i === 0} className="group rounded-2xl bg-surface-container-low shadow-sm overflow-hidden">
              <summary className="list-none [&::-webkit-details-marker]:hidden p-space-md flex items-center justify-between cursor-pointer hover:bg-surface-container">
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-surface-variant flex items-center justify-center text-primary">
                    <Icon size={18} />
                  </span>
                  <span className="font-headline-sm text-[20px] text-on-surface font-semibold">{title}</span>
                </span>
                <ChevronDown size={22} className="text-on-surface-variant transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-space-md pb-space-md font-body-md text-body-md text-on-surface-variant">{body}</div>
            </details>
          ))}
        </div>
      </section>

      {/* Related */}
      <section className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin pb-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm mb-space-lg">
          <div>
            <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">
              {region ? `More from ${region.name}` : 'More to explore'}
            </span>
            <h2 className="font-headline-lg text-headline-lg md:font-display-md md:text-display-md text-on-surface tracking-tight">
              You May Also Love
            </h2>
          </div>
          <Link
            href={region ? `/shop?region=${region.slug}` : '/shop'}
            className="font-label-lg text-label-lg text-primary hover:underline"
          >
            {region ? `Shop all of ${region.name} →` : 'Shop all pieces →'}
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-lg">
          {related.map((p) => (
            <ShopProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

// Photographer credit, required by the photo's licence (e.g. Wikimedia CC BY-SA).
function PhotoCreditLine({ credit }: { credit: PhotoCredit }) {
  return (
    <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
      Photo:{' '}
      <a href={credit.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
        {credit.author}, Wikimedia Commons
      </a>
      {', '}
      {credit.licenceUrl ? (
        <a href={credit.licenceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
          {credit.licence}
        </a>
      ) : (
        credit.licence
      )}
    </p>
  );
}
