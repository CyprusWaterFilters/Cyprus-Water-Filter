export const ranges = [
  { name: 'FX', label: 'Commercial-grade fine filtration, made for home.', description: 'A commercial-grade range adapted for residential use, combining carbon filtration with a fine membrane. We’ll help confirm the right size and connection for your home.', detail: '0.1 μm nominal ultrafiltration (UF)', purpose: 'Everyday drinking & cooking', tone: 'blue' },
  { name: 'HF2', label: 'Commercial-grade carbon filtration at home.', description: 'Commercial-grade carbon filtration selected for residential use, reducing chlorine taste and odour with sizes to suit different households.', detail: '0.5 μm nominal filtration', purpose: 'Taste & odour reduction', tone: 'mint' },
  { name: 'HF2-S', label: 'Professional filtration for coffee and ice machines.', description: 'The red FLUUX HF2-S cartridges combine 0.5 μm sediment filtration and activated carbon block with polyphosphate to help inhibit limescale buildup.', detail: '0.5 μm sediment filtration with scale inhibition', purpose: 'Commercial coffee and ice machines', tone: 'red' },
];
export const modelName = (range: string, size: number) => range === 'HF2-S' ? `HF2-${size}S` : `${range}-${size}`;
export const productImage = (range: string, size: number) => {
  if (![10, 15, 17].includes(size)) return undefined;
  if (range === 'FX') return `/images/fx-${size}-with-head.webp`;
  if (range === 'HF2') return `/images/hf2-${size}-white.webp`;
  if (range === 'HF2-S') return `/images/hf2-s-${size}.png`;
  return undefined;
};

// Microfilter FX Filter System technical sheet, product specifications and operation.
export const fxSpecifications: Partial<Record<number, { capacity: number; flow: number; cartridge: string }>> = {
  10: { capacity: 30000, flow: 5.68, cartridge: 'FX-10R' },
  15: { capacity: 60567, flow: 9.46, cartridge: 'FX-15R' },
  17: { capacity: 71922, flow: 9.46, cartridge: 'FX-17R' },
};
// HF2-10 capacity and flow follow the supplied product label; other sizes retain catalogue ratings.
export const hf2Specifications: typeof fxSpecifications = {
  10: { capacity: 45424, flow: 7.57, cartridge: 'HF2-10R' },
  15: { capacity: 64352, flow: 5.3, cartridge: 'HF2-15R' },
  17: { capacity: 79494, flow: 6.4, cartridge: 'HF2-17R' },
};
// Microfilter FLUUX HF2-S system ratings (kr.fluux.co.kr/92).
export const hf2sSpecifications: typeof hf2Specifications = {
  10: { capacity: 37854, flow: 3.8, cartridge: 'HF2-10SR' },
  15: { capacity: 64352, flow: 5.3, cartridge: 'HF2-15SR' },
  17: { capacity: 79494, flow: 6.4, cartridge: 'HF2-17SR' },
};
export const sizes = [10, 15, 17];
const platinumMembraneCapacity = '75 GPD';
export const platinumWasser = {
  name: 'Platinum Wasser',
  model: 'Platinum Wasser Ultra 6 Booster',
  size: null,
  tone: 'platinum-wasser',
  image: '/images/platinum-wasser.webp',
  modelCode: 'PLAT-F-ULTRA6B',
  specificationsUrl: 'https://www.platinumwasser.de/en/products/140-ultra6-booster-4260582019029.html',
  capacity: platinumMembraneCapacity,
  litresPerDay: 284,
  specifications: [
    { label: 'Membrane salt rejection', value: '95%' },
    { label: 'Storage tank volume', value: '12 L' },
    { label: 'System dimensions', value: '435 × 360 × 150 mm' },
    { label: 'Water temperature', value: '2–38 °C' },
    { label: 'Operating pressure', value: '2.2–6.0 bar' },
    { label: 'Maximum feed water TDS', value: '1,500 ppm' },
    { label: 'Feed water pH', value: '2–11' },
    { label: 'Maximum feed water chlorine', value: '0.3 ppm' },
  ],
  stages: [
    { label: '10-inch polypropylene sediment prefilter', rating: '5 µm', description: 'Traps larger suspended particles such as sand, rust and sediment.' },
    { label: 'Activated carbon block prefilter', rating: '10″', description: 'Reduces chlorine and some organic compounds before the water reaches the membrane.' },
    { label: '10-inch fine polypropylene sediment prefilter', rating: '1 µm', description: 'Captures finer suspended particles before reverse osmosis.' },
    { label: 'ECO reverse osmosis membrane', rating: platinumMembraneCapacity, description: 'Reduces dissolved salts and other dissolved substances in the water.' },
    { label: 'Granular activated carbon post-filter', description: 'Improves the taste and odour of the water before it reaches the drinking-water tap.' },
    { label: 'Dolomite mineral post-filter', description: 'Adds minerals back to the filtered water to improve its taste.' },
  ],
  description: 'An under-sink reverse osmosis system with an electric booster pump that raises the pressure supplied to the membrane when the incoming water pressure is low.',
  detail: 'Six-stage reverse osmosis with electric booster pump',
  purpose: 'Drinking and cooking water',
};
export const standaloneSystems = [platinumWasser];
export const products = [
  ...ranges.flatMap(range => sizes.map(size => ({ ...range, size, model: modelName(range.name, size) }))),
  ...standaloneSystems,
];
export const catalogueRanges = [...ranges.map(range => range.name), ...standaloneSystems.map(system => system.name)];
export type Product = (typeof products)[number];
