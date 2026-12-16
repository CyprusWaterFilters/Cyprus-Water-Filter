'use client';
import { FloatingWhatsAppButton } from '@/components/floating-whatsapp';
import { enquiryMessage, enquiryUrl } from '@/lib/business';

import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, Search, X, SlidersHorizontal, MessageCircle, Check } from 'lucide-react';
import { useLanguage } from './language-provider';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { ProductEnquiry } from './product-enquiry';
import { ScrollEntrances } from './scroll-entrances';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ecosoftSofteners, waterSofteners } from '@/lib/water-softeners';
import { waterCoolers } from '@/lib/water-coolers';
import { showerFilters, showerFilterPrice } from '@/lib/shower-filters';
import { uvSystems } from '@/lib/uv-systems';
import { outdoorHousings } from '@/lib/outdoor-housings';
import { productSlug } from '@/lib/product-routes';
import { ranges, catalogueRanges, platinumWasser, sizes, products, productImage, hf2Specifications, hf2sSpecifications, fxSpecifications, type Product } from '@/lib/products';
import { defaultFilters, isStandaloneRange, readFilters, filterProducts, type CatalogueFilters } from '@/lib/catalogue';

const productPrices: Partial<Record<string, { installation: number; maintenance?: number; product?: number }>> = {
  ...Object.fromEntries(showerFilters.filter(({ id }) => id !== 'fitaqua-shower-filter').map(({ id }) => [id, showerFilterPrice])),
  'fitaqua-shower-filter': { installation: 35 },
  ...Object.fromEntries(uvSystems.map(({ id, installation }) => [id, { installation }])),
  'fx-10': { installation: 240 },
  'hf2-10': { installation: 220 },
  [productSlug(platinumWasser.model)]: { installation: 550, maintenance: 120 },
  'three-stage-plus-1': { installation: 210, maintenance: 100 },
  'three-stage-plus-2': { installation: 190, maintenance: 80 },
  'reverse-osmosis-system': { installation: 380, maintenance: 100 },
  'ecosoft-standard-pro': { installation: 490, maintenance: 100 },
  'ecosoft-absolute': { installation: 580, maintenance: 120 },
  'pure-ux6-600g': { installation: 590 },
  'avido-smart-pt-2488': { product: 390, installation: 50 },
  'midea-jl2245t-e-iot': { product: 295, installation: 50 },
  'fountric-qrd21-01e': { product: 395, installation: 50 },
  'watercare-dwp-815t': { product: 390, installation: 50 },
  'watercare-dwp-sl219': { product: 390, installation: 50 },
  'watercare-floor-white': { product: 490, installation: 50 },
};

function UvProductPhotos({ id, name, greek }: { id: string; name: string; greek: boolean }) {
  if (id === 'uv-c-led-flow-sensor') {
    const clipId = 'uv-led-carton-crop';
    return <div className="uv-product-gallery">
      <svg className="uv-product-photo" viewBox="65 435 1030 545" role="img"
        aria-label={greek ? 'Αρχική συσκευασία UV-C LED' : 'Original UV-C LED packaging'}>
        <defs><clipPath id={clipId}><polygon points="136,463 1049,486 1065,931 1014,944 99,917 91,897"/></clipPath></defs>
        <image href="/images/uv/uv-c-led-flow-sensor.webp" width={1153} height={1536} clipPath={`url(#${clipId})`}/>
      </svg>
      <img className="uv-product-photo" src="/images/uv/uv-c-led-unit.webp" width={960} height={640}
        alt={greek ? 'Ενδεικτική εικόνα μονάδας UV-C LED' : 'Illustration of the UV-C LED unit'}/>
    </div>;
  }
  return <img className="uv-product-photo" src="/images/uv/ultrarays-uv-c-kit.webp" width={960} height={640}
    alt={greek ? `Ενδεικτική εικόνα του σετ ${name}` : `Illustration of the ${name} kit`}/>;
}

const coolerGalleries: Partial<Record<string, readonly string[]>> = {
  'avido-smart-pt-2488': ['avido-smart', 'avido-smart-showroom'],
  'midea-jl2245t-e-iot': ['midea-jl2245t', 'midea-jl2245t-angle'],
  'fountric-qrd21-01e': ['fountric-white', 'fountric-black'],
  'watercare-dwp-815t': ['815t-colours', '815t-kitchen'],
  'watercare-floor-white': ['dwt-2023-front', 'floor-white'],
};

const threeStagePlusVariants = [
  { variant: 1, model: 'D-250', minMicrons: 0.01, maxMicrons: 0.1, photo: 'three-stage-plus-cartridges.svg' },
  { variant: 2, model: 'D-230', minMicrons: 1, maxMicrons: 1, photo: 'three-stage-plus-d230-cartridges.svg' },
];

const krausenSystems = [
  {
    id: 'krausen-pro-800',
    model: 'Krausen Pro Series 800 GPD · 10″ Big Blue',
    terms: '800 GPD Big Blue 800G-3213',
    flow: '1.6–2.1 L/min',
    membranes: '1 × 800 GPD (800G-3213)',
    dimensions: '450 × 200 × 600 mm',
    stages: [
      '10″ Big Blue sediment filter, 5 μm',
      '10″ Big Blue coconut carbon block, 10 μm',
      'Reverse osmosis membrane',
      'Coconut-shell activated carbon postfilter',
    ],
    source: 'https://www.neowater.com.cy/product-page/krausen-pro-series-800gpd-10-big-blue-r-o-water-system',
  },
  {
    id: 'krausen-new-line',
    model: 'Krausen New Line 800 / 1600 GPD',
    terms: '800 GPD 1600 GPD 3113-800-S',
    flow: '800 GPD ≈ 2 L/min · 1600 GPD ≈ 4 L/min',
    membranes: '1 × 800 GPD / 2 × 800 GPD (KRAUSEN-3113-800-S)',
    dimensions: null,
    stages: [
      '10″ polypropylene sediment filter, 5 μm',
      '10″ polypropylene sediment filter, 1 μm',
      '10″ activated carbon prefilter',
      'Reverse osmosis membrane',
      'Activated carbon postfilter',
    ],
    source: 'https://www.neowater.com.cy/product-page/krausen-800-1600-gpd-direct-flow-water-system-smart-controller-leak-detector',
  },
];

function ProductVisual({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { t } = useLanguage();
  if (product.size === null) return <div className="catalogue-visual platinum-wasser">
    <span className="catalogue-origin-label" lang="en" dir="ltr">{'Made in Germany'}</span>
    <img src={product.image} alt={t(product.model)} width={1121} height={1403} loading={eager ? 'eager' : 'lazy'}/>
  </div>;
  return <div className={`catalogue-visual ${product.tone}`}>
    <span className="catalogue-range-tag">{product.name}</span><span className="catalogue-size-tag">{product.size}″</span>
    {productImage(product.name, product.size) ? <img src={productImage(product.name, product.size)} alt={t('FLUUX {model} water filter cartridge', { model: product.model })} width={1122} height={1402} loading={eager ? 'eager' : 'lazy'}/> : <div className="catalogue-type-product"><span>FLUUX</span><strong>{product.name}</strong><span>{product.size} {t('inches')}</span><p>{t(product.purpose)}</p></div>}
    {product.name === 'HF2-S' && <img className="catalogue-hf2s-head" src="/images/hf2s-filter-head.webp" alt={t('FLUUX filter head')} width={320} height={320} loading={eager ? 'eager' : 'lazy'}/>}
  </div>;
}

export function ProductCatalogue({ slug }: { slug?: string }) {
  const { t, language } = useLanguage();
  const [filters, setFilters] = useState<CatalogueFilters>(defaultFilters);
  const detail = products.find(product => productSlug(product.model) === slug);
  useEffect(() => {
    const read = () => setFilters(readFilters(new URLSearchParams(window.location.search)));
    if (slug) return;
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, [slug]);
  function updateFilters(next: CatalogueFilters) {
    setFilters(next);
    const url = new URL(window.location.href);
    for (const [key, value] of [['range', next.range], ['size', next.size], ['q', next.query]]) {
      if (!value || (key !== 'q' && value === 'all')) url.searchParams.delete(key); else url.searchParams.set(key, value);
    }
    window.history.replaceState({}, '', url);
  }
  function enquire(subject: string) { window.location.assign(enquiryUrl(t(enquiryMessage, { subject: t(subject) }))); }
  const fx = detail?.name === 'FX' && detail.size !== null ? fxSpecifications[detail.size] : undefined;
  const number = new Intl.NumberFormat(language);
  const euro = new Intl.NumberFormat(language, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  function renderFxSpecifications(fx: (typeof fxSpecifications)[number]) {
    return (
fx && <dl className="catalogue-detail-specs">
          <div><dt>{t('Rated capacity')}</dt><dd>{t('{value} L', { value: number.format(fx.capacity) })}</dd></div>
          <div><dt>{t('Filtration media and performance')}</dt><dd>{t('Coconut-based activated carbon block reduces chlorine taste and odour. A sediment layer captures suspended particles before ultrafiltration.')} {t('The manufacturer’s performance sheet lists reduction claims for specific substances under test conditions.')}</dd></div>
          <div><dt>{t('Rated flow')}</dt><dd>{t('{value} L/min', { value: number.format(fx.flow) })}</dd></div>
          <div><dt>{t('Replacement cartridge')}</dt><dd><bdi>{fx.cartridge}</bdi></dd></div>
          <div><dt>{t('Operating pressure')}</dt><dd><bdi>{'30–125 psi'}</bdi></dd></div>
          <div><dt>{t('Water temperature')}</dt><dd><bdi>{'4–38 °C'}</bdi></dd></div>
          <div><dt>{t('System inlet and outlet')}</dt><dd><bdi>3/8″</bdi></dd></div>
          <div><dt>{t('Filter head valve')}</dt><dd>{t('Automatic water shut-off')}</dd></div>
        </dl>
    );
  }
  function renderHf2Specifications(size: number) {
    const specs = hf2Specifications[size];
    if (!specs) return null;
    return <dl className="catalogue-detail-specs">
      <div><dt>{t('HF2 catalogue capacity')}</dt><dd>{t('{value} L', { value: number.format(specs.capacity) })}</dd></div>
      <div><dt>{t('HF2 catalogue flow')}</dt><dd>{t('{value} L/min', { value: number.format(specs.flow) })}</dd></div>
      <div><dt>{t('Replacement cartridge')}</dt><dd><bdi>{specs.cartridge}</bdi></dd></div>
      <div><dt>{t('Operating pressure')}</dt><dd><bdi>{'30–125 psi'}</bdi></dd></div>
      <div><dt>{t('Water temperature')}</dt><dd><bdi>{'4–38 °C'}</bdi></dd></div>
      <div><dt>{t('Filter head connections')}</dt><dd>{t('3/8″ connection, with a 1/4″ inlet option')}</dd></div>
      <div><dt>{t('Filtration media and performance')}</dt><dd>{t('Activated carbon reduces chlorine taste and odour. The built-in sediment filter captures suspended particles. The version we supply includes scale inhibition to help limit limescale buildup.')}</dd></div>
    </dl>;
  }
  function renderHf2sSpecifications(size: number, full = false) {
    const specs = hf2sSpecifications[size];
    if (!specs) return null;
    return <dl className="catalogue-detail-specs">
      <div><dt>{t('Rated capacity')}</dt><dd>{t('{value} L', { value: number.format(specs.capacity) })}</dd></div>
      <div><dt>{t('Rated flow')}</dt><dd>{t('{value} L/min', { value: number.format(specs.flow) })}</dd></div>
      <div><dt>{t('Filter head connections')}</dt><dd>{t('3/8″ connection, with a 1/4″ inlet option')}</dd></div>
      <div><dt>{t('Filter head valve')}</dt><dd>{t('Automatic water shut-off')}</dd></div>
      {full && <>
        <div><dt>{t('Replacement cartridge')}</dt><dd><bdi>{specs.cartridge}</bdi></dd></div>
        <div><dt>{t('Filtration media and performance')}</dt><dd>{t('Mechanical filtration captures sediment, activated carbon block reduces chlorine taste and odour, and polyphosphate helps limit scale deposits in equipment.')}</dd></div>
      </>}
    </dl>;
  }
  const platinumCapacity = t('{gpd} (up to {litres} L/day)', {
    gpd: platinumWasser.capacity,
    litres: number.format(platinumWasser.litresPerDay),
  });
  function renderPlatinumStages(Heading: 'h3' | 'h4' = 'h3') {
    return <section aria-label={t('Six filtration stages')} className="catalogue-filtration-stages">
      <Heading className="font-semibold">{t('Six filtration stages')}</Heading>
      <ol>
        {platinumWasser.stages.map(stage => (
          <li key={stage.label}>
            <strong>{t(stage.label)}{stage.rating && <> · <bdi>{stage.rating}</bdi></>}</strong>
            <p>{t(stage.description)}</p>
          </li>
        ))}
      </ol>
    </section>;
  }

  function renderPrice(id: string, includeMaintenance = false) {
    const price = productPrices[id];
    if (!price) return null;
    if (price.product !== undefined) return <p className="product-price">{euro.format(price.product)}</p>;

    const formatted = euro.format(price.installation);
    const installation = language === 'el' && (id === 'fx-10' || id === 'hf2-10')
      ? `${formatted} με εφαρμογή`
      : t('{price} with installation', { price: formatted });

    return <>
      <p className="product-price">{installation}</p>
      {includeMaintenance && price.maintenance !== undefined &&
        <p className="text-sm font-medium">{t('Annual maintenance {price}', { price: euro.format(price.maintenance) })}</p>}
    </>;
  }

  function productHref(id: string) {
    return `/products/${id}?lang=${language}`;
  }

  function renderCard(id: string, name: string, media: ReactNode, details?: ReactNode) {
    if (slug) {
      if (slug !== id) return null;
      return <article className="product-profile" key={id}>
        <div className="product-profile-media">{media}</div>
        <div className="catalogue-card-copy product-profile-copy">
          <h1>{name}</h1>
          {renderPrice(id, true)}
          {details}
        </div>
      </article>;
    }

    return <article className="catalogue-card product-tile" id={id} key={id}>
      <div className="product-tile-media">{media}</div>
      <div className="product-tile-copy">
        <div className="product-tile-heading">
          <h3>{name}</h3>
          {renderPrice(id)}
        </div>
        <Link className="button primary" href={productHref(id)} aria-label={`${t('Learn more')} · ${name}`}>
          {t('Learn more')}<ArrowRight size={16} aria-hidden="true"/>
        </Link>
      </div>
    </article>;
  }

  function renderProductCard(product: Product, index: number) {
    return renderCard(productSlug(product.model), product.size === null ? t(product.model) : product.model,
      <ProductVisual product={product} eager={index < 3}/>);
  }
  const visible = filterProducts(filters);
  const cartridges = visible.filter(product => product.size !== null);
  const reverseOsmosisSystems = visible.filter(product => product.size === null);
  const reverseOsmosisModel = t('Reverse osmosis system');
  const showReverseOsmosisSystem = filters.range === 'all' && filters.size === 'all'
    && [reverseOsmosisModel, 'Reverse osmosis system'].some(model => model.toLowerCase().includes(filters.query.trim().toLowerCase()));
  const ecosoftModel = 'Ecosoft Standard Pro';
  const showEcosoft = filters.range === 'all' && filters.size === 'all'
    && ecosoftModel.toLowerCase().includes(filters.query.trim().toLowerCase());
  const absoluteModel = 'Ecosoft Absolute';
  const showAbsolute = filters.range === 'all' && filters.size === 'all'
    && absoluteModel.toLowerCase().includes(filters.query.trim().toLowerCase());
  const ux6Model = 'Pure Water Filters UX6 600G';
  const showUx6 = filters.range === 'all' && filters.size === 'all'
    && [ux6Model, '520696401707'].some(term => term.toLowerCase().includes(filters.query.trim().toLowerCase()));
  const crossModel = 'Ecosoft CROSS 90';
  const crossCode = 'MO3600PECO';
  const showCross = filters.range === 'all' && filters.size === 'all'
    && [crossModel, 'CROSS90', crossCode].some(term => term.toLowerCase().includes(filters.query.trim().toLowerCase()));
  const searchTerm = filters.query.trim().toLowerCase().replace(/[\s-]/g, '');
  const visibleKrausen = filters.range === 'all' && filters.size === 'all'
    ? krausenSystems.filter(({ model, terms }) => `${model} ${terms}`.toLowerCase().replace(/[\s-]/g, '').includes(searchTerm))
    : [];
  const industrialModel = 'Ecosoft MO 36000';
  const showIndustrial = filters.range === 'all' && filters.size === 'all'
    && ['ecosoftmo36000', 'industrialreverseosmosis', 'm36vctfwe', '396gph'].some(term => term.includes(searchTerm));
  const otherOsmosisCards = [showReverseOsmosisSystem, showEcosoft, showAbsolute, showUx6, showCross, showIndustrial];
  const visibleThreeStage = threeStagePlusVariants.filter(({ variant, model }) =>
    filters.range === 'all' && filters.size === 'all' &&
    `Three Stage Plus ${variant} ${model}`.toLowerCase().replace(/[\s-]/g, '').includes(searchTerm));
  const visibleShowerFilters = showerFilters.filter(({ id, name }) =>
    slug ? slug === id : filters.range === 'all' && filters.size === 'all' &&
      `${name} ${id === 'fitaqua-shower-filter' ? 'black chrome μαύρο χρωμέ' : ''} shower filters φίλτρα μπάνιου φίλτρο ντους`.toLowerCase().replace(/[\s-]/g, '').includes(searchTerm));
  const visibleUv = uvSystems.filter(({ id, name }) =>
    slug ? slug === id : filters.range === 'all' && filters.size === 'all' &&
      `${name} ${id} UV water disinfection sterilizer λάμπες UV απολύμανση νερού`.toLowerCase().replace(/[\s-]/g, '').includes(searchTerm));
  const scaleId = 'ips-kalyxx-blueline';
  const scaleName = 'IPS KalyxX BlueLine';
  const visibleScale = slug ? slug === scaleId : filters.range === 'all' && filters.size === 'all' &&
    ['ipskalyxxblueline', 'limescale', 'antiscale', 'διασπαστήςαλάτων', 'διασπαστηςαλατων'].some(term => term.includes(searchTerm));
  const visibleOutdoor = outdoorHousings.filter(([image, name]) =>
    slug ? slug === `outdoor-${image}` : filters.range === 'all' && filters.size === 'all' &&
      name.toLowerCase().replace(/[\s-]/g, '').includes(searchTerm));
  const visibleSofteners = waterSofteners.filter(({ id, name }) =>
    slug ? slug === id : filters.range === 'all' && filters.size === 'all' &&
      `${name} water softener αποσκληρυντές νερού`.toLowerCase().replace(/[\s-]/g, '').includes(searchTerm));
  const visibleEcosoftSofteners = ecosoftSofteners.filter(({ id, name, code }) =>
    slug ? slug === id : filters.range === 'all' && filters.size === 'all' &&
      `${name} ${code} water softener αποσκληρυντές νερού`.toLowerCase().replace(/[\s-]/g, '').includes(searchTerm));
  const visibleCoolers = waterCoolers.filter(({ id, name }) =>
    slug ? slug === id : filters.range === 'all' && filters.size === 'all' &&
      `${name} water cooler dispenser ψύκτες νερού`.toLowerCase().replace(/[\s-]/g, '').includes(searchTerm));
  const visibleCount = Number(visibleScale) + visibleShowerFilters.length + visibleUv.length + visibleCoolers.length + visibleEcosoftSofteners.length + visibleSofteners.length + visibleOutdoor.length + visibleThreeStage.length + visible.length + visibleKrausen.length + otherOsmosisCards.filter(Boolean).length;
  const totalCount = 1 + showerFilters.length + uvSystems.length + waterCoolers.length + ecosoftSofteners.length + waterSofteners.length + outdoorHousings.length + threeStagePlusVariants.length + products.length + krausenSystems.length + otherOsmosisCards.length;
  const hasOtherOsmosis = otherOsmosisCards.some(Boolean);
  const active = filters.range !== 'all' || filters.size !== 'all' || filters.query !== '';
  return <>
    <ScrollEntrances/>
    <SiteHeader onEnquire={enquire} productsPage/>
    <main id="main" className={slug ? "catalogue-page product-page" : "catalogue-page"}>
      {slug && <nav className="product-back" aria-label={t('Breadcrumb')}>
        <Link href={`/products?lang=${language}#${slug}`}><ArrowRight className="product-back-arrow" size={18} aria-hidden="true"/>{t('Our filters')}</Link>
      </nav>}
      {detail && <article className="product-profile">
        <div className="product-profile-media">
          <ProductVisual product={detail} eager/>
          {(detail.model === 'FX-10' || detail.model === 'HF2-10') && <img
            src={`/images/${detail.model.toLowerCase()}-installation.webp`}
            alt={t('{model} installation under the sink', { model: detail.model })}
            loading="lazy"
          />}
        </div>
      <div className="catalogue-card-copy product-profile-copy"><p className="eyebrow">{detail.name} · {t('Series')}</p><h1>{detail.size === null ? t(detail.model) : detail.model}</h1><p className="catalogue-detail-description">{t(detail.description)}</p>
        {detail.size !== null && <fieldset className="catalogue-detail-sizes"><legend>{t('Cartridge size')}</legend><div>{sizes.map(size => <Link key={size} aria-current={detail.size === size ? 'page' : undefined} href={productHref(productSlug(products.find(product => product.name === detail.name && product.size === size)?.model ?? detail.model))}>{size}″</Link>)}</div></fieldset>}
        <dl className="catalogue-detail-specs"><div><dt>{t('Filtration')}</dt><dd>{t(detail.detail)}</dd></div><div><dt>{detail.name === 'HF2-S' ? t('Applications') : t('Everyday use')}</dt><dd>{t(detail.purpose)}</dd></div></dl>
        {renderFxSpecifications(fx)}
        {detail.name === 'HF2' && detail.size !== null && renderHf2Specifications(detail.size)}
        {detail.name === 'HF2-S' && detail.size !== null && <>
          {renderHf2sSpecifications(detail.size, true)}
          <p className="catalogue-detail-note"><a href="https://kr.fluux.co.kr/92">{t('Microfilter FLUUX specifications')}</a></p>
        </>}
        {detail === platinumWasser ? <>
          <dl className="catalogue-detail-specs">
            <div><dt>{t('Rated daily production')}</dt><dd><bdi>{platinumCapacity}</bdi></dd></div>
            {platinumWasser.specifications.map(spec => (
              <div key={spec.label}><dt>{t(spec.label)}</dt><dd><bdi>{spec.value}</bdi></dd></div>
            ))}
          </dl>
          {renderPlatinumStages()}
          <dl className="catalogue-detail-specs"><div><dt>{t('Installation')}</dt><dd>{t('Uses a separate storage tank and drinking-water tap. Requires a cold-water feed, drain connection and power outlet.')}</dd></div></dl>
          <p className="catalogue-detail-note"><a href={platinumWasser.specificationsUrl}>{t('Platinum Wasser product specifications')}</a></p>
        </> : detail.size !== null && detail.name !== 'HF2-S' && <p className="catalogue-detail-note">{t('Size alone does not confirm compatibility. Ask us to check the connection and the right model for your home.')}</p>}
        {renderPrice(productSlug(detail.model), true)}
        <ProductEnquiry model={detail.model} onEnquire={enquire}/>
      </div>
      </article>}
      {!slug && <>
      <section className="catalogue-hero" aria-labelledby="catalogue-title">
        <div className="catalogue-hero-copy">
          <nav className="catalogue-breadcrumb" aria-label={t('Breadcrumb')}><a href={`/?lang=${language}`}>{t('Home')}</a><span aria-hidden="true">/</span><span>{t('Our filters')}</span></nav>
          <div className="catalogue-hero-heading"><p className="eyebrow">{t('COMMERCIAL-GRADE. HOME-READY.')}</p><h1 id="catalogue-title">{t('Commercial-grade filtration')}<br/><em>{t('fitted for home.')}</em></h1></div>
          <div className="catalogue-hero-details"><p className="catalogue-hero-description">{t('Compare cartridge filtration and pumped reverse osmosis systems for your home.')}</p><a className="catalogue-hero-link" href="#browse">{t('Explore all systems')}<ArrowRight size={19}/></a><div className="catalogue-hero-facts"><span><Check size={15}/>{t('3 cartridge ranges and reverse osmosis')}</span><span><Check size={15}/>{t('10, 15 & 17 inches')}</span><span><Check size={15}/>{t('Local fitting guidance')}</span></div></div>
        </div>
      </section>
      <section className="catalogue-browser" id="browse" aria-labelledby="browse-title">
        <div className="catalogue-browser-heading"><div><p className="eyebrow">{t('COMMERCIAL SYSTEMS FOR THE HOME')}</p><h2 id="browse-title">{t('Choose your')} <em>{t('system.')}</em></h2></div><a href="#catalogue-help">{t('Need help matching your home?')}<ArrowUpRight size={17}/></a></div>
        <div className="catalogue-controls">
          <fieldset className="catalogue-range-controls"><legend>{t('Filter ranges')}</legend><div>
            <button aria-pressed={filters.range === 'all'} onClick={() => updateFilters({ ...filters, range: 'all' })}>{t('All filters')}<span>{totalCount}</span></button>
            {catalogueRanges.map(range => <button key={range} aria-pressed={filters.range === range} onClick={() => updateFilters({ ...filters, range, size: isStandaloneRange(range) ? 'all' : filters.size })}>{t(range)}<span>{products.filter(product => product.name === range).length}</span></button>)}
          </div></fieldset>
          <label className="catalogue-search"><Search size={18} aria-hidden="true"/><span className="sr-only">{t('Search by model')}</span><input type="search" maxLength={80} value={filters.query} placeholder={t('Search by model')} onChange={event => updateFilters({ ...filters, query: event.target.value })}/>{filters.query && <button aria-label={t('Clear search')} onClick={() => updateFilters({ ...filters, query: '' })}><X size={16}/></button>}</label>
          <div className="catalogue-size-row"><fieldset className="catalogue-size-controls" disabled={isStandaloneRange(filters.range)}><legend><SlidersHorizontal size={16} aria-hidden="true"/>{t('Cartridge size')}</legend><div><button aria-pressed={filters.size === 'all'} onClick={() => updateFilters({ ...filters, size: 'all' })}>{t('All sizes')}</button>{sizes.map(size => <button key={size} aria-pressed={filters.size === String(size)} onClick={() => updateFilters({ ...filters, size: String(size) })}>{size}″</button>)}</div></fieldset><p role="status" aria-live="polite">{t('Showing {count} of {total} filters', { count: visibleCount, total: totalCount })}</p>{active && <button className="catalogue-reset" onClick={() => updateFilters(defaultFilters)}>{t('Reset filters')}<X size={14}/></button>}</div>
        </div>
        {visible.some(product => product.name === 'HF2-S') && (filters.range === 'HF2-S' || visible.every(product => product.name === 'HF2-S')) &&
          <section className="catalogue-hf2s-applications" aria-labelledby="hf2s-title">
            <h3 id="hf2s-title">{'FLUUX HF2-S'}</h3>
            <p>{t('Professional filtration for coffee and ice machines.')}</p>
            <div>
              <figure><img src="/images/hf2s-espresso.webp" alt="" width={768} height={512} loading="lazy"/><figcaption>{t('Commercial espresso machine')}</figcaption></figure>
              <figure><img src="/images/hf2s-ice.webp" alt="" width={768} height={512} loading="lazy"/><figcaption>{t('Commercial ice machine')}</figcaption></figure>
            </div>
          </section>
        }
        {cartridges.length > 0 && <div className="catalogue-grid">{cartridges.map(renderProductCard)}</div>}
        {visibleCount === 0 && <div className="catalogue-empty"><Search size={28}/><h3>{t('No filters found')}</h3><p>{t('Try another model or clear your filters to see the full collection.')}</p><button className="button primary" onClick={() => updateFilters(defaultFilters)}>{t('View all filters')}<ArrowRight size={18}/></button></div>}
      </section>
      </>}
      {!detail && <>
      {(slug ? slug.startsWith('three-stage-plus-') : visibleThreeStage.length > 0) && <section className={slug ? undefined : 'catalogue-browser'} id="three-stage-plus" aria-labelledby={slug ? undefined : "three-stage-plus-title"}>
        {!slug && <div className="catalogue-browser-heading">
          <h2 id="three-stage-plus-title">{t('Three Stage Plus Filters')}</h2>
        </div>}
        <div className={slug ? undefined : "catalogue-grid"}>
          {visibleThreeStage.map(({ variant, model, minMicrons, maxMicrons, photo }) => (
            renderCard(`three-stage-plus-${variant}`, `Three Stage Plus ${variant}`,
              <img src="/images/three-stage-plus.svg" alt={`Three Stage Plus ${variant}`} width={850} height={850} loading={slug ? 'eager' : 'lazy'}/>,
              <>
                <ol className="mt-3 list-decimal space-y-1 ps-5">
                  <li><bdi>{'Sediment MX D-105 · 5 µm'}</bdi></li>
                  <li><bdi>{'Sediment MX D-100 · 1 µm'}</bdi></li>
                  <li><bdi>{`Pure Aqua ${model}`}</bdi> · {t('Activated carbon block filter')}{model === 'D-230' && <> · {t('Filtration with scale inhibition')}</>} · <bdi>{minMicrons === maxMicrons ? `${number.format(minMicrons)} µm` : `${number.format(minMicrons)}–${number.format(maxMicrons)} µm`}</bdi> · {t('{value} L/min', { value: number.format(4) })} · {t('Recommended replacement: 12 months or {capacity}', { capacity: t('{value} L', { value: number.format(40000) }) })}</li>
                </ol>
                <figure className="mt-3 flex items-center gap-3">
                  <img className="size-20 shrink-0 rounded-lg object-contain" src="/images/water-leak-detector.svg" alt="" width={320} height={320} loading="lazy"/>
                  <figcaption className="text-sm font-medium">{t('Installation includes a leak detector with water shut-off.')}</figcaption>
                </figure>
                <img className="product-secondary-image" src={`/images/${photo}`} alt="" width={540} height={220} loading="lazy"/>
                <ProductEnquiry model={`Three Stage Plus ${variant}`} onEnquire={enquire}/>
              </>)
          ))}
        </div>
      </section>}
      {(!slug || (!slug.startsWith('three-stage-plus-') && !slug.startsWith('outdoor-') && !visibleScale && !slug.startsWith('saturn-') && visibleEcosoftSofteners.length === 0 && visibleCoolers.length === 0 && visibleShowerFilters.length === 0 && visibleUv.length === 0)) && (hasOtherOsmosis || reverseOsmosisSystems.length > 0 || visibleKrausen.length > 0) && (
        <section className={slug ? undefined : "catalogue-browser"} id="reverse-osmosis" aria-labelledby={slug ? undefined : "reverse-osmosis-title"}>
          {!slug && <div className="catalogue-browser-heading">
            <h2 id="reverse-osmosis-title">{t('Reverse osmosis water filters')}</h2>
          </div>}
          <div className={slug ? undefined : 'catalogue-grid'}>
          {!slug && reverseOsmosisSystems.map(renderProductCard)}
          {showReverseOsmosisSystem && renderCard('reverse-osmosis-system', reverseOsmosisModel,
              <img src="/images/reverse-osmosis-system.webp" alt={reverseOsmosisModel} width={768} height={880} loading={slug ? 'eager' : 'lazy'}/>,
              <>
              <p className="catalogue-card-purpose">{t('Six-stage reverse osmosis system with pump and remineralisation filter')}</p>
              <ul className="list-disc space-y-1 ps-5 text-sm">
                <li>{t('75 GPD membrane and 3.0 G storage tank')}</li>
                <li>{t('Up to 60 L per day, with a 1:3 ratio of filtered water to reject water')}</li>
                <li>{t('Built-in pressure gauge, solenoid valve and flow restrictor')}</li>
                <li>{t('Complete installation kit with tap')}</li>
              </ul>
              <ProductEnquiry model={reverseOsmosisModel} onEnquire={enquire}/>
              </>)}
          {showEcosoft && renderCard('ecosoft-standard-pro', ecosoftModel,
              <img src="/images/ecosoft-standard-pro.webp" alt={ecosoftModel} width={1000} height={1000} loading={slug ? 'eager' : 'lazy'}/>,
              <>
              <p className="catalogue-card-purpose">{t('Six-stage reverse osmosis system with pump and remineralisation filter')}</p>
              <ol className="list-decimal space-y-1 ps-5 text-sm">
                <li>{t('Polypropylene sediment prefilter, 5 µm')}</li>
                <li>{t('Granular coconut-shell activated carbon prefilter')}</li>
                <li>{t('Polypropylene sediment prefilter, 1 µm')}</li>
                <li>{t('Reverse osmosis membrane')} <bdi>{'Ecosoft 50 GPD'}</bdi></li>
                <li>{t('Coconut-shell activated carbon postfilter')}</li>
                <li>{t('Remineralisation filter')}</li>
              </ol>
              <ProductEnquiry model={ecosoftModel} onEnquire={enquire}/>
              </>)}
          {showAbsolute && renderCard('ecosoft-absolute', absoluteModel,
              <img src="/images/ecosoft-absolute.webp" alt={absoluteModel} width={850} height={1200} loading={slug ? 'eager' : 'lazy'}/>,
              <>
              <p className="catalogue-card-purpose">{t('Six-stage reverse osmosis system with pump and remineralisation filter')}</p>
              <ol className="list-decimal space-y-1 ps-5 text-sm">
                <li>{t('10-inch polypropylene sediment prefilter')}</li>
                <li>{t('10″ activated carbon prefilter')}</li>
                <li>{t('10-inch fine polypropylene sediment prefilter')}</li>
                <li>{t('Reverse osmosis membrane')} <bdi>{'Ecosoft 75 GPD'}</bdi></li>
                <li>{t('Coconut-shell activated carbon postfilter')} <bdi>{'(inline)'}</bdi></li>
                <li>{t('Remineralisation filter')}</li>
              </ol>
              <p className="text-sm">{t('Uses a separate storage tank and drinking-water tap. Requires a cold-water feed, drain connection and power outlet.')}</p>
              <ProductEnquiry model={absoluteModel} onEnquire={enquire}/>
              </>)}
          {showUx6 && renderCard('pure-ux6-600g', ux6Model,
              <img src="/images/pure-ux6-600g.webp" alt={ux6Model} width={750} height={750} loading={slug ? 'eager' : 'lazy'}/>,
              <>
              <p className="catalogue-card-purpose">{t('Tankless under-sink reverse osmosis with direct flow')}</p>
              <ul className="list-disc space-y-1 ps-5 text-sm">
                <li>{t('Five-stage filtration with a 3-in-1 PCF filter and a 600 GPD reverse osmosis membrane')}</li>
                <li>{t('Maximum flow of 90 litres per hour (1.5 litres per minute)')}</li>
                <li>{t('1 litre of filtered water per 0.5 litre sent to the drain')}</li>
                <li>{t('Built-in pump and automatic membrane flushing')}</li>
                <li>{t('Complete installation kit with tap')}</li>
              </ul>
              <dl className="catalogue-detail-specs">
                <div><dt>{t('Model code')}</dt><dd><bdi>520696401707</bdi></dd></div>
                <div><dt>{t('Dimensions')}</dt><dd><bdi>{t('13 × 39.7 × 37.6 cm')}</bdi></dd></div>
              </dl>
              <ProductEnquiry model={ux6Model} onEnquire={enquire}/>
              </>)}
          {showCross && renderCard('ecosoft-cross-90', crossModel,
              <img src="/images/ecosoft-cross-90.webp" alt={crossModel} width={850} height={850} loading={slug ? 'eager' : 'lazy'}/>,
              <>
              <p className="catalogue-card-purpose">{t('Tankless under-sink reverse osmosis with direct flow')}</p>
              <ul className="list-disc space-y-1 ps-5 text-sm">
                <li>{t('Maximum flow of 90 litres per hour (1.5 litres per minute)')}</li>
                <li>{t('Three-stage filtration with a sediment and carbon prefilter, a 600 GPD reverse osmosis membrane and a carbon postfilter')}</li>
                <li>{t('Built-in pump and automatic membrane flushing')}</li>
                <li>{t('Smart tap, water quality and filter replacement indicators, and leak protection')}</li>
              </ul>
              <dl className="catalogue-detail-specs">
                <div><dt>{t('Model code')}</dt><dd><bdi>{crossCode}</bdi></dd></div>
              </dl>
              <ProductEnquiry model={crossModel} onEnquire={enquire}/>
              </>)}
          {visibleKrausen.length > 0 && (!slug || slug.startsWith('krausen-')) && (
            <section className={slug ? undefined : "product-commercial"} id="commercial-reverse-osmosis" aria-labelledby={slug ? undefined : "commercial-ro-title"}>
              {!slug && <>
              <h3 id="commercial-ro-title" className="text-2xl font-semibold">{t('Commercial reverse osmosis systems')}</h3>
              <figure className="mt-4 overflow-hidden rounded-2xl bg-white">
                <img className="block h-auto w-full" src="/images/commercial-coffee-and-ice.webp" alt={t('Commercial espresso machine and ice maker in a coffee shop')} width={1200} height={600} loading="lazy"/>
                <figcaption className="px-4 py-3">{t('For coffee shops, espresso machines and ice makers.')}</figcaption>
              </figure></>}
              <div className={slug ? undefined : 'catalogue-grid'}>
              {visibleKrausen.map(system => (
                renderCard(system.id, system.model,
              <img src={`/images/${system.id}.webp`} alt={system.model} width={1080} height={759} loading={slug ? 'eager' : 'lazy'}/>,
              <>
                    <p className="catalogue-card-purpose">{t('Direct-flow reverse osmosis with booster pump and no storage tank')}</p>
                    <dl className="catalogue-detail-specs">
                      <div><dt>{t('Filtered water flow')}</dt><dd><bdi>{system.flow}</bdi></dd></div>
                      <div><dt>{t('Reverse osmosis membrane')}</dt><dd><bdi>{system.membranes}</bdi></dd></div>
                      {system.dimensions && <div><dt>{t('Dimensions')}</dt><dd><bdi>{system.dimensions}</bdi></dd></div>}
                    </dl>
                    <p className="font-semibold">{t('Filtration stages')} · {system.stages.length}</p>
                    <ol className="list-decimal space-y-1 ps-5 text-sm">
                      {system.stages.map(stage => <li key={stage}>{t(stage)}</li>)}
                    </ol>
                    <p>{t('Smart controller with filter-change indicator, flow monitoring, automatic membrane flushing and leak detection.')}</p>
                    <p className="catalogue-detail-note"><a href={system.source}>{t('NeoWater technical specifications')}</a></p>
                    <ProductEnquiry model={system.model} onEnquire={enquire} commercial/>
              </>)
              ))}
              </div>
            </section>
          )}
          {showIndustrial && renderCard('ecosoft-mo36000', industrialModel,
              <img src="/images/ecosoft-mo36000.webp" alt={industrialModel} width={1000} height={1000} loading={slug ? 'eager' : 'lazy'}/>,
              <>
              <p className="catalogue-card-purpose">{t('Industrial reverse osmosis system')}</p>
              <dl className="catalogue-detail-specs">
                <div><dt>{t('Model code')}</dt><dd><bdi>{'M36VCTFWE'}</bdi></dd></div>
                <div><dt>{t('Filtered water flow')}</dt><dd><bdi>{t('1,500 L/h (396 US gal/h)')}</bdi></dd></div>
                <div><dt>{t('Reverse osmosis membrane')}</dt><dd><bdi>{'6 × XLE-4040'}</bdi></dd></div>
                <div><dt>{t('Power supply')}</dt><dd><bdi>{'230 V / 50 Hz · 1.9 kW'}</bdi></dd></div>
                <div><dt>{t('Operating pressure')}</dt><dd><bdi>{'8–12 bar'}</bdi></dd></div>
                <div><dt>{t('Dimensions')}</dt><dd><bdi>{'900 × 620 × 1500 mm'}</bdi></dd></div>
              </dl>
              <p className="text-sm">{t('Rated flow at 25 °C and feed water TDS of 1,000 mg/L. Actual output depends on feed water conditions.')}</p>
              <p className="catalogue-detail-note"><a href="https://ecosoft.ua/upload/iblock/e82/mo36000_tech.pdf">{t('Ecosoft technical datasheet')}</a></p>
              <ProductEnquiry model={industrialModel} onEnquire={enquire} message={t('Hello! I am interested in the {model} industrial reverse osmosis system for my business.', { model: industrialModel })}/>
              </>)}
          </div>
        </section>
      )}
      </>}
      {visibleShowerFilters.length > 0 && <section className={slug ? undefined : 'catalogue-browser'}
        id="shower-filters" aria-labelledby={slug ? undefined : 'shower-filters-title'}>
        {!slug && <div className="catalogue-browser-heading">
          <h2 id="shower-filters-title">{language === 'el' ? 'Φίλτρα μπάνιου' : 'Shower Filters'}</h2>
        </div>}
        <div className={slug ? undefined : 'catalogue-grid'}>
          {visibleShowerFilters.map(({ id, name }) => renderCard(id, name,
            <div className="water-cooler-media">
              <img src={`/images/shower-filters/${id}.webp`} alt={name} loading={slug ? 'eager' : 'lazy'}/>
            </div>,
            <>
              {id === 'fitaqua-shower-filter' ? <>
                <p>{language === 'el'
                  ? 'Φίλτρο ντους σε μαύρο και χρωμέ. Το μέσο χαλκού και ψευδαργύρου και τα πολυφωσφορικά βοηθούν στη μείωση του χλωρίου και στον περιορισμό των επικαθίσεων αλάτων.'
                  : 'Shower filter available in black and chrome. Its copper-zinc medium and polyphosphates help reduce chlorine and limit limescale buildup.'}</p>
                <p>{language === 'el'
                  ? 'Φίλτρο μίας χρήσης. Όταν χρειαστεί αλλαγή, αντικαθίσταται ολόκληρο, χωρίς ανταλλακτικό.'
                  : 'Single-use filter. When replacement is due, replace the entire unit; there is no separate cartridge.'}</p>
                <dl className="catalogue-detail-specs">
                  <div><dt>{t('Water temperature')}</dt><dd><bdi>{'2–45 °C'}</bdi></dd></div>
                  <div><dt>{t('System inlet and outlet')}</dt><dd><bdi>½″</bdi></dd></div>
                  <div><dt>{t('Dimensions')}</dt><dd><bdi>{'54 × 140 mm'}</bdi></dd></div>
                </dl>
                <div className="fitaqua-photo-row">
                  <figure>
                    <img src="/images/shower-filters/fitaqua-chrome.webp" alt={language === 'el' ? 'Φίλτρο FITAQUA σε χρωμέ' : 'Chrome FITAQUA filter'} width={1536} height={1536} loading="lazy"/>
                    <figcaption>{language === 'el' ? 'Χρωμέ' : 'Chrome'}</figcaption>
                  </figure>
                  <figure>
                    <img src="/images/shower-filters/fitaqua-installed.webp" alt={language === 'el' ? 'Φίλτρο FITAQUA τοποθετημένο στο ντους' : 'FITAQUA filter installed in a shower'} width={1536} height={1536} loading="lazy"/>
                    <figcaption>{language === 'el' ? 'Παράδειγμα εγκατάστασης' : 'Installation example'}</figcaption>
                  </figure>
                  <figure className="fitaqua-photo-wide">
                    <img src="/images/shower-filters/fitaqua-black-installation-detail.webp" alt={language === 'el' ? 'Μαύρο FITAQUA και κοντινή λήψη της σύνδεσής του στο ντους' : 'Black FITAQUA filter and a close-up of its shower connection'} width={1536} height={1024} loading="lazy"/>
                    <figcaption>{language === 'el' ? 'Μαύρο φίλτρο και σύνδεση στο ντους' : 'Black filter and shower connection'}</figcaption>
                  </figure>
                </div>
              </> : <p className="text-sm font-medium">
                {language === 'el' ? 'Ανταλλακτικό φίλτρο' : 'Replacement cartridge'}{' · '}
                <bdi>{euro.format(showerFilterPrice.replacement)}</bdi>
              </p>}
              <ProductEnquiry model={name} onEnquire={enquire}/>
            </>,
          ))}
        </div>
      </section>}
      {visibleUv.length > 0 && <section className={slug ? undefined : 'catalogue-browser'}
        id="uv-water-sterilizers" aria-labelledby={slug ? undefined : 'uv-water-sterilizers-title'}>
        {!slug && <div className="catalogue-browser-heading">
          <h2 id="uv-water-sterilizers-title">{language === 'el' ? 'Συστήματα απολύμανσης νερού UV' : 'UV Water Sterilizers'}</h2>
        </div>}
        <div className={slug ? undefined : 'catalogue-grid'}>
          {visibleUv.map(({ id, name, descriptionEl, descriptionEn, featuresEl, featuresEn }) => renderCard(id, name,
            <UvProductPhotos id={id} name={name} greek={language === 'el'}/>,
            <>
              <p>{language === 'el' ? descriptionEl : descriptionEn}</p>
              <p className="text-sm">{language === 'el'
                ? 'Η εικόνα του εξοπλισμού είναι ενδεικτική.'
                : 'The equipment image is illustrative.'}</p>
              <ul className="list-disc space-y-1 ps-5">
                {(language === 'el' ? featuresEl : featuresEn).map(feature => <li key={feature}>{feature}</li>)}
              </ul>
              <ProductEnquiry model={name} onEnquire={enquire}/>
            </>,
          ))}
        </div>
      </section>}
      {visibleScale && <section className={slug ? undefined : 'catalogue-browser'}
        id="scale-treatment" aria-labelledby={slug ? undefined : 'scale-treatment-title'}>
        {!slug && <div className="catalogue-browser-heading">
          <h2 id="scale-treatment-title">{language === 'el' ? 'Διασπαστής αλάτων' : 'Limescale Protection'}</h2>
        </div>}
        <div className={slug ? undefined : 'catalogue-grid'}>
          {renderCard(scaleId, scaleName,
            <img src="/images/scale/kalyxx-blueline.webp" alt={scaleName} width={800} height={800} loading={slug ? 'eager' : 'lazy'}/>,
            <>
              <p>{language === 'el'
                ? 'Συσκευή προστασίας από επικαθίσεις αλάτων που τοποθετείται στη σωλήνωση. Η γαλβανική επεξεργασία TGP® βοηθά να περιοριστεί η δημιουργία επικαθίσεων σε σωληνώσεις, βρύσες και θερμοσίφωνες.'
                : 'Inline limescale protection device. TGP® galvanic treatment helps reduce the formation of scale deposits in pipes, taps and water heaters.'}</p>
              <ul className="list-disc space-y-1 ps-5">
                <li>{language === 'el' ? 'Ανοξείδωτο σώμα. Για συμβατά δίκτυα κρύου πόσιμου και ζεστού νερού.' : 'Stainless-steel body. For compatible cold drinking-water and hot-water lines.'}</li>
                <li>{language === 'el' ? 'Λειτουργεί χωρίς ηλεκτρικό ρεύμα, χημικά πρόσθετα ή ανταλλακτικό φίλτρο.' : 'Operates without electricity, chemical additives or a replacement cartridge.'}</li>
                <li>{language === 'el' ? 'Δεν αφαιρεί τα διαλυμένα άλατα και δεν αντικαθιστά αποσκληρυντή ή φίλτρο πόσιμου νερού.' : 'Does not remove dissolved minerals or replace a water softener or drinking-water filter.'}</li>
                <li>{language === 'el' ? 'Η διάσταση σύνδεσης επιλέγεται ανάλογα με τη σωλήνωση και την απαιτούμενη παροχή.' : 'Connection size is selected to suit the pipework and required flow.'}</li>
              </ul>
              <figure>
                <div style={{ aspectRatio: '4 / 1', overflow: 'hidden', position: 'relative' }}>
                  <img src="/images/scale/kalyxx-cutaway.webp"
                    alt={language === 'el' ? 'Ενδεικτική τομή της συσκευής πάνω στη σωλήνωση' : 'Illustrative cutaway of the device in the pipework'}
                    style={{ position: 'absolute', top: '-250%', width: '100%', maxHeight: 'none' }}
                    width={1400} height={1400} loading="lazy"/>
                </div>
                <figcaption className="mt-2 text-sm">{language === 'el' ? 'Ενδεικτική τομή' : 'Illustrative cutaway'}</figcaption>
              </figure>
              {slug && <figure className="mt-3">
                <img src="/images/scale/kalyxx-galvanic-diagram.jpg"
                  alt={language === 'el' ? 'Διάγραμμα της γαλβανικής κυψέλης του KalyxX και σύγκριση κρυστάλλων ασβεστίτη και αραγωνίτη' : 'Diagram of the KalyxX galvanic cell and comparison of calcite and aragonite crystals'}
                  className="block h-auto w-full max-w-[600px] rounded-lg"
                  width={600} height={600} loading="lazy" decoding="async"/>
                <figcaption className="mt-2 text-sm">{language === 'el' ? 'Ενδεικτικό διάγραμμα λειτουργίας της γαλβανικής κυψέλης' : 'Illustrative diagram of the galvanic cell'}</figcaption>
              </figure>}
              <ProductEnquiry model={scaleName} onEnquire={enquire}/>
            </>,
          )}
        </div>
      </section>}
      {visibleOutdoor.length > 0 && <section className={slug ? undefined : 'catalogue-browser'}
        id="outdoor-filter-housings" aria-labelledby={slug ? undefined : 'outdoor-title'}>
        {!slug && <div className="catalogue-browser-heading">
          <h2 id="outdoor-title">{t('Outdoor Filter Housings')}</h2>
        </div>}
        <div className={slug ? undefined : 'catalogue-grid'}>
          {visibleOutdoor.map(([image, name, english, greek]) => renderCard(
            `outdoor-${image}`, name,
            <img src={`/images/outdoor/${image}.webp`} alt={name} loading={slug ? 'eager' : 'lazy'}/>,
            <>
              <p>{language === 'el' ? greek : english}</p>
              <ProductEnquiry model={name} onEnquire={enquire}/>
            </>,
          ))}
        </div>
      </section>}
      {!slug && !active && <section className="catalogue-browser" aria-labelledby="outdoor-installations-title">
        <div className="catalogue-browser-heading">
          <h2 id="outdoor-installations-title">{language === 'el' ? 'Φωτογραφίες εγκαταστάσεων' : 'Installation photos'}</h2>
        </div>
        <div className="catalogue-grid">
          {[1, 2, 3, 4, 5, 6].map(number => (
            <div key={number} className="aspect-[4/5] overflow-hidden rounded-2xl bg-white">
              <img className={number === 6 ? "h-full w-full scale-125 object-cover object-top origin-top" : "h-full w-full object-contain"}
              src={`/images/outdoor/installation-${number}.webp`} loading="lazy"
              alt={language === 'el' ? 'Εγκατάσταση φίλτρου νερού με τις σωληνώσεις της' : 'Water filter installation with pipework'}/>
            </div>
          ))}
        </div>
        <p className="mt-5">{language === 'el'
          ? 'Στις εγκαταστάσεις δύο σταδίων, στο πρώτο περίβλημα μπαίνει φίλτρο ιζημάτων στο κατάλληλο μέγεθος και στο δεύτερο πολυφωσφορικό φίλτρο για τον περιορισμό των επικαθίσεων αλάτων.'
          : 'In two-stage installations, the first housing takes a compatible sediment cartridge, and the second takes a polyphosphate cartridge to help limit limescale buildup.'}</p>
      </section>}
      {(visibleSofteners.length > 0 || visibleEcosoftSofteners.length > 0) && <section className={slug ? undefined : 'catalogue-browser'}
        id="water-softeners" aria-labelledby={slug ? undefined : 'water-softeners-title'}>
        {!slug && <div className="catalogue-browser-heading">
          <h2 id="water-softeners-title">{t('Water Softeners')}</h2>
        </div>}
        <div className={slug ? undefined : 'catalogue-grid'}>
          {visibleSofteners.map(softener => renderCard(
            softener.id, softener.name,
            <img src={`/images/${softener.id}.webp`} alt={softener.name} width={softener.width} height={softener.height} loading={slug ? 'eager' : 'lazy'}/>,
            <>
              <p>{t('An ion-exchange resin softener that reduces water hardness. Includes a bypass, low-salt and service alerts, an anti-flood alarm and holiday mode.')}</p>
              <dl className="catalogue-detail-specs">
                <div><dt>{t('Nominal water flow')}</dt><dd><bdi>{number.format(softener.flow)}{' m³/h'}</bdi></dd></div>
                <div><dt>{t('Softened water between regenerations at 10 °dH')}</dt><dd><bdi>{number.format(softener.capacity)}{' m³'}</bdi></dd></div>
                <div><dt>{t('Resin volume')}</dt><dd><bdi>{softener.resin}{' L'}</bdi></dd></div>
                <div><dt>{t('Average water per regeneration')}</dt><dd><bdi>{'<'}{softener.water}{' L'}</bdi></dd></div>
                <div><dt>{t('Average salt per regeneration')}</dt><dd><bdi>{number.format(softener.salt)}{' kg'}</bdi></dd></div>
                <div><dt>{t('Inlet and outlet')}</dt><dd><bdi>{'¾″'}</bdi></dd></div>
                <div><dt>{t('Operating pressure')}</dt><dd><bdi>{number.format(1.5)}{'–6 bar'}</bdi></dd></div>
                <div><dt>{t('Dimensions')}</dt><dd><bdi>{softener.dimensions}</bdi></dd></div>
              </dl>
              <ProductEnquiry model={softener.name} onEnquire={enquire}/>
            </>,
          ))}
          {visibleEcosoftSofteners.map(softener => renderCard(
            softener.id, softener.name,
            <img src={`/images/${softener.id}.webp`} alt={softener.name} width={650} height={650} loading={slug ? 'eager' : 'lazy'}/>,
            <>
              <p>{softener.id === 'ecosoft-azure-250'
                ? t('Cabinet water softener for a utility room or basement.')
                : t('Compact cabinet water softener for apartments, with under-sink installation where space allows.')}</p>
              <dl className="catalogue-detail-specs">
                <div><dt>{t('Model code')}</dt><dd><bdi>{softener.code}</bdi></dd></div>
                <div><dt>{t('Resin volume')}</dt><dd><bdi>{softener.resin}{' L'}</bdi></dd></div>
                <div><dt>{t('Maximum water flow')}</dt><dd><bdi>{number.format(softener.flow)}{' m³/h'}</bdi></dd></div>
                <div><dt>{t('Capacity at 250 mg/L CaCO₃ inlet hardness')}</dt><dd><bdi>{number.format(softener.capacity)}{' m³'}</bdi></dd></div>
                <div><dt>{t('Average water per regeneration')}</dt><dd><bdi>{softener.water}{' L'}</bdi></dd></div>
                <div><dt>{t('Average salt per regeneration')}</dt><dd><bdi>{number.format(softener.salt)}{' kg'}</bdi></dd></div>
                <div><dt>{t('Operating pressure')}</dt><dd><bdi>{'2–6 bar'}</bdi></dd></div>
                <div><dt>{t('Inlet and outlet')}</dt><dd><bdi>{'¾″'}</bdi></dd></div>
                <div><dt>{t('Dimensions')}</dt><dd><bdi>{softener.dimensions}</bdi></dd></div>
              </dl>
              <ProductEnquiry model={softener.name} onEnquire={enquire}/>
            </>,
          ))}
        </div>
      </section>}
      {visibleCoolers.length > 0 && <section className={slug ? undefined : 'catalogue-browser'}
        id="water-coolers" aria-labelledby={slug ? undefined : 'water-coolers-title'}>
        {!slug && <div className="catalogue-browser-heading">
          <h2 id="water-coolers-title">{t('Water Coolers')}</h2>
        </div>}
        <div className={slug ? undefined : 'catalogue-grid'}>
          {visibleCoolers.map(cooler => {
            const gallery = slug ? coolerGalleries[cooler.id] : undefined;
            const price = productPrices[cooler.id];
            return renderCard(cooler.id, cooler.name,
              gallery ? <div className="water-cooler-gallery">
                {cooler.id.startsWith('watercare-') && <span className="water-cooler-origin" lang="en" dir="ltr">{'Made in Korea'}</span>}
                {gallery.map(photo => <img key={photo} src={`/images/water-coolers/${photo}.webp`} alt={cooler.name} loading="eager"/>)}
              </div> : <div className={!slug && cooler.id === 'watercare-dwp-sl219' ? 'water-cooler-media grid-cols-2' : 'water-cooler-media'}>
                {cooler.id.startsWith('watercare-') && <span className="water-cooler-origin" lang="en" dir="ltr">{'Made in Korea'}</span>}
                <img className={cooler.image === '816sd' ? 'water-cooler-catalogue-crop' : undefined}
                  src={`/images/water-coolers/${cooler.image}.webp`} alt={cooler.name} loading={slug ? 'eager' : 'lazy'}/>
                {!slug && cooler.id === 'watercare-dwp-sl219' && <img src="/images/water-coolers/sl219-black.webp" alt="WaterCare DWP-SL219 Black" loading="lazy"/>}
              </div>,
              <>
                {cooler.id === 'fountric-qrd21-01e' ? <>
                  <p>{language === 'el'
                    ? 'Επιτραπέζιος διανομέας ζεστού και κρύου νερού με απευθείας σύνδεση στην παροχή. Η έκδοση UF συνδυάζει φίλτρο άνθρακα, μεμβράνη υπερδιήθησης και φίλτρο PAC.'
                    : 'Mains-connected countertop dispenser for hot and cold water. The UF version combines carbon filtration, an ultrafiltration membrane and a PAC filter.'}</p>
                  <p>{language === 'el'
                    ? 'Οθόνη αφής για ρύθμιση της θερμοκρασίας ζεστού και κρύου νερού, επιλογή ενός ποτηριού ή συνεχούς ροής και ειδοποίηση αλλαγής φίλτρων. Η ψύξη γίνεται με συμπιεστή.'
                    : 'Touch controls for hot and cold water temperature, single-glass or continuous dispensing, and a filter-change reminder. Cooling uses a compressor.'}</p>
                  <dl className="catalogue-detail-specs">
                    <div><dt>{language === 'el' ? 'Διαστάσεις' : 'Dimensions'}</dt><dd><bdi>{'220 × 400 × 470 mm'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Απόδοση ψύξης' : 'Cooling capacity'}</dt><dd><bdi>{'2 L/h'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Απόδοση θέρμανσης' : 'Heating capacity'}</dt><dd><bdi>{'5 L/h'}</bdi></dd></div>
                    <div><dt>{t('Cooling and heating power')}</dt><dd><bdi>{'100 W / 420 W'}</bdi></dd></div>
                  </dl>
                  <p className="catalogue-detail-note">{language === 'el'
                    ? 'Οι χωρητικότητες των δεξαμενών και το ακριβές εύρος θερμοκρασιών εκκρεμούν για επιβεβαίωση από τον προμηθευτή.'
                    : 'Tank volumes and exact temperature ranges are pending supplier confirmation.'}</p>
                  <p className="catalogue-detail-note"><a href="https://www.fountric.net/product/countertop-smart-water-purifier/3-stage-filtration-compressor-cooling-sensor-touch-screen-tabletop-smart-water-purifier.html">{t('Technical specifications')}</a></p>
                </> : cooler.id === 'midea-jl2245t-e-iot' ? <>
                  <p>{language === 'el'
                    ? 'Επιτραπέζιος διανομέας που συνδέεται στην παροχή νερού και διαθέτει κρύο, ζεστό και νερό θερμοκρασίας δωματίου. Διαθέτει Wi‑Fi, οθόνη αφής, λειτουργία ECO, παιδικό κλείδωμα και αυτόματο καθαρισμό.'
                    : 'Countertop dispenser that connects to the water supply and serves cold, hot and room-temperature water. Features include Wi-Fi, touch controls, ECO mode, a child lock and automatic cleaning.'}</p>
                  <p>{language === 'el'
                    ? 'Φίλτρα PAC και UF&C (υπερδιήθηση και άνθρακας), λυχνία UV‑LED και ένδειξη αλλαγής φίλτρων.'
                    : 'PAC and UF&C filtration (ultrafiltration and carbon), a UV LED and a filter replacement indicator.'}</p>
                  <dl className="catalogue-detail-specs">
                    <div><dt>{t('Width')}</dt><dd><bdi>{'260 mm'}</bdi></dd></div>
                    <div><dt>{t('Height')}</dt><dd><bdi>{'433 mm'}</bdi></dd></div>
                    <div><dt>{t('Depth')}</dt><dd><bdi>{'445 mm'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Δεξαμενές κρύου / ζεστού' : 'Cold / hot tanks'}</dt><dd><bdi>{'2 L / 1 L'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Απόδοση ψύξης' : 'Cooling capacity'}</dt><dd><bdi>{'2.5 L/h (≤10 °C)'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Απόδοση θέρμανσης' : 'Heating capacity'}</dt><dd><bdi>{'4 L/h (≥85 °C)'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Επιλογές ποσότητας' : 'Volume presets'}</dt><dd><bdi>{'180 / 450 mL'}</bdi></dd></div>
                  </dl>
                  <p className="catalogue-detail-note"><a href="https://www.midea.com/content/dam/midea-aem/it/purificatori-d%27acqua/jl2245t-e-iot/Manuale-Utente-T2.pdf">{t('Technical specifications')}</a></p>
                </> : cooler.id === 'avido-smart-pt-2488' ? <>
                  <p>{language === 'el'
                    ? 'Επιτραπέζιος ψύκτης με απευθείας σύνδεση στην παροχή νερού. Διαθέτει οθόνη αφής για επιλογή θερμοκρασίας και ποσότητας, παιδική ασφάλεια για το ζεστό νερό και ένδειξη αλλαγής φίλτρων.'
                    : 'Countertop dispenser that connects to the water supply. The touchscreen controls temperature and serving volume, with a child lock for hot water and filter replacement alerts.'}</p>
                  <dl className="catalogue-detail-specs">
                    <div><dt>{t('Width')}</dt><dd><bdi>{'180 mm'}</bdi></dd></div>
                    <div><dt>{t('Height')}</dt><dd><bdi>{'380 mm'}</bdi></dd></div>
                    <div><dt>{t('Depth')}</dt><dd><bdi>{'425 mm'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Δεξαμενή κρύου νερού' : 'Cold water tank'}</dt><dd><bdi>{'1.5 L'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Παροχή κρύου νερού' : 'Cold water output'}</dt><dd><bdi>{'1.5 L/h'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Θερμοκρασία κρύου νερού' : 'Cold water temperature'}</dt><dd><bdi>{'5–12 °C'}</bdi></dd></div>
                    <div><dt>{language === 'el' ? 'Θερμοκρασία ζεστού νερού' : 'Hot water temperature'}</dt><dd><bdi>{'40–100 °C'}</bdi></dd></div>
                    <div><dt>{t('Cooling and heating power')}</dt><dd><bdi>{'125 W / 2100 W'}</bdi></dd></div>
                  </dl>
                  <p>{language === 'el'
                    ? 'Άμεση θέρμανση. Η έκδοση UF συνδυάζει φίλτρο ιζημάτων και ενεργού άνθρακα, μεμβράνη υπερδιήθησης με ίνες ενεργού άνθρακα και UV-C.'
                    : 'Instant heating. The UF configuration combines a sediment and carbon filter, an ultrafiltration membrane with activated carbon fibre, and UV-C.'}</p>
                  <p className="catalogue-detail-note"><a href="https://www.avidowater.com/wp-content/uploads/2025/11/Avido-PT-2488-Manual.pdf">{t('Technical specifications')}</a></p>
                </> : <>
                  <p>{cooler.type === 'countertop'
                    ? t('Countertop dispenser with separate hot and cold water taps.')
                    : t('Floor-standing dispenser with separate hot and cold water taps.')}</p>
                  {cooler.id === 'watercare-dwp-sl219' && <p className="catalogue-detail-note">
                    {language === 'el' ? 'Δέχεται σύνδεση με φίλτρο νερού.' : 'Can be connected to a water filter.'}
                    {' '}<a href="https://www.synergyforlife.com.cy/vi-7100/">{t('Technical specifications')}</a>
                  </p>}
                  {cooler.filtration && <p>{t('Four filtration stages: sediment, pre-carbon, UF membrane and post-carbon.')}</p>}
                  {cooler.id === 'watercare-dwp-816s' && <p>{t('The DWP-816SD datasheet lists a 4 L cold tank for UF or 6 L for RO, a 2.5 L hot tank and dimensions of 300 × 365 × 1000 mm (W × D × H).')}</p>}
                  {cooler.specs && <>
                    <dl className="catalogue-detail-specs">
                      <div><dt>{t('Height')}</dt><dd><bdi>{cooler.specs.height}{' mm'}</bdi></dd></div>
                      <div><dt>{t('Width')}</dt><dd><bdi>{cooler.specs.width}{' mm'}</bdi></dd></div>
                      <div><dt>{t('Depth')}</dt><dd><bdi>{cooler.specs.depth}{' mm'}</bdi></dd></div>
                      <div><dt>{t('Stainless-steel cold water tank')}</dt><dd><bdi>{cooler.specs.cold}</bdi></dd></div>
                      <div><dt>{t('Stainless-steel hot water tank')}</dt><dd><bdi>{cooler.specs.hot}</bdi></dd></div>
                      {cooler.id === 'watercare-floor-white' ? <>
                        <div><dt>{language === 'el' ? 'Θερμοκρασία κρύου νερού' : 'Cold water temperature'}</dt><dd><bdi>{'4–10 °C'}</bdi></dd></div>
                        <div><dt>{language === 'el' ? 'Θερμοκρασία ζεστού νερού' : 'Hot water temperature'}</dt><dd><bdi>{'85–90 °C'}</bdi></dd></div>
                        <div><dt>{language === 'el' ? 'Βάρος' : 'Weight'}</dt><dd><bdi>{'32 kg'}</bdi></dd></div>
                        <div><dt>{t('Cooling and heating power')}</dt><dd><bdi>{'110 W / 450 W'}</bdi></dd></div>
                        <div><dt>{language === 'el' ? 'Μέγιστη ισχύς σε αναμονή' : 'Maximum standby power'}</dt><dd><bdi>{'3 W'}</bdi></dd></div>
                        <div><dt>{language === 'el' ? 'Συμπιεστής' : 'Compressor'}</dt><dd>{'LG / Daewoo'}</dd></div>
                      </> : cooler.id === 'watercare-dwp-sl219' ? <>
                        <div><dt>{language === 'el' ? 'Θερμοκρασία κρύου νερού' : 'Cold water temperature'}</dt><dd><bdi>{'3–7 °C'}</bdi></dd></div>
                        <div><dt>{language === 'el' ? 'Θερμοκρασία ζεστού νερού' : 'Hot water temperature'}</dt><dd><bdi>{'77–85 °C'}</bdi></dd></div>
                        <div><dt>{language === 'el' ? 'Βάρος' : 'Weight'}</dt><dd><bdi>{'16 kg'}</bdi></dd></div>
                        <div><dt>{language === 'el' ? 'Ισχύς ψύξης' : 'Cooling power'}</dt><dd><bdi>{'100 W'}</bdi></dd></div>
                      </> : <>
                        <div><dt>{t('Power supply')}</dt><dd><bdi>{'220 V AC · 50–60 Hz'}</bdi></dd></div>
                        <div><dt>{t('Cooling and heating power')}</dt><dd><bdi>{'100 W / 450 W (±10%)'}</bdi></dd></div>
                      </>}
                    </dl>
                    {cooler.id !== 'watercare-dwp-sl219' && cooler.id !== 'watercare-floor-white' && <p className="catalogue-detail-note"><a href="https://www.ubsin.com/eng/products/WaterPurifier/HotColdWaterPurifier/Water-Purifer-DWP-815T-Feature.asp">{t('Technical specifications')}</a></p>}
                  </>}
                  {cooler.id !== 'watercare-dwp-sl219' && cooler.id !== 'watercare-floor-white' && <p className="catalogue-detail-note">{cooler.specs
                    ? t('Exact hot and cold water outlet temperatures are not listed in the available specifications.')
                    : t('Tank capacities, outlet temperatures and dimensions are pending supplier confirmation.')}</p>}
                  {cooler.recall && <p className="catalogue-detail-note">{t('A Korean recall notice covers older units of this model. Confirm the serial number and recall status with the supplier before purchasing.')} <a href="https://www.safetykorea.kr/release/certDetail?certNum=HH071984-19001D&amp;certUid=5443012">{t('Recall notice')}</a></p>}
                </>}
                {cooler.id === 'watercare-floor-white' && <p>{language === 'el'
                  ? 'Ψύκτης μεγάλης χωρητικότητας για επαγγελματικούς χώρους, με κουμπί παιδικής ασφάλειας.'
                  : 'High-capacity dispenser for workplaces and hospitality, with a child safety button.'}</p>}
                {cooler.alternative && cooler.id !== 'avido-smart-pt-2488' && <img className="product-secondary-image" src={`/images/water-coolers/${cooler.alternative}.webp`} alt={cooler.name} loading="lazy"/>}
                {cooler.source && <p className="catalogue-detail-note"><a href={cooler.source}>{t('Puritec product information')}</a></p>}
                {price?.product !== undefined && <p className="text-sm font-medium">
                  {language === 'el' ? 'Εγκατάσταση' : 'Installation'}{' · '}
                  <bdi>{euro.format(price.installation)}</bdi>
                </p>}
                <ProductEnquiry model={cooler.name} onEnquire={enquire}/>
              </>,
            );
          })}
        </div>
      </section>}
      {!slug && <section className="catalogue-help" id="catalogue-help"><div><p className="eyebrow">{t('COMMERCIAL CAPABILITY. THE RIGHT HOME FIT.')}</p><h2>{t('Your water. Your home.')}<br/><em>{t('Your system.')}</em></h2><p>{t('Tell us about your water, available space and current setup. We’ll translate the commercial specifications into a clear residential recommendation.')}</p><button className="button white" onClick={() => enquire(t('choosing a commercial-grade water filter for my home'))}><MessageCircle size={20}/>{t('Match my home')}<ArrowUpRight size={18}/></button></div><div className="catalogue-range-guide">{ranges.map(range => <div key={range.name}><span>{range.name}</span><p>{t(range.purpose)}</p></div>)}<p className="catalogue-fit-note">{t('We’ll confirm price, compatibility and fitting options before you decide.')}</p></div></section>}
    </main>
    <SiteFooter onEnquire={enquire}/>
    <FloatingWhatsAppButton onClick={() => enquire(t('a water filter for my home'))}/>
  </>;
}
