const puritec = 'https://www.puritec.com.cy/index.php?route=product/product&product_id=';

export const waterCoolers = [
  { id: 'watercare-dwp-815t', name: 'WaterCare DWP-815T', image: '815t-red', alternative: '815t-black', source: puritec + '188', type: 'countertop', recall: true, filtration: true, specs: { width: 300, height: 510, depth: 365, cold: '3.8 L', hot: '1.5 L' } },
  { id: 'watercare-dwp-816s', name: 'WaterCare DWP-816S', image: '816sd', alternative: null, source: puritec + '189', type: 'floor', recall: true, filtration: true, specs: { width: 300, height: 1130, depth: 365, cold: '3.8 L', hot: '2.0 L' } },
  { id: 'watercare-dwp-sl219', name: 'WaterCare DWP-SL219', image: 'sl219-white', alternative: 'sl219-black', source: puritec + '190', type: 'countertop', recall: false, filtration: false, specs: { width: 220, height: 430, depth: 460, cold: '3.8 L', hot: '1.5 L' } },
  { id: 'watercare-floor-white', name: 'WaterCare DWT 2023', image: 'floor-white', alternative: null, source: null, type: 'floor', recall: false, filtration: true, specs: { width: 390, height: 1220, depth: 385, cold: '10 L', hot: '7 L' } },
  { id: 'avido-smart-pt-2488', name: 'AVIDO Smart PT-2488', image: 'avido-smart', alternative: 'avido-smart-showroom', source: null, type: 'countertop', recall: false, filtration: false, specs: null },
  { id: 'midea-jl2245t-e-iot', name: 'Midea JL2245T-E-IOT', image: 'midea-jl2245t', alternative: null, source: null, type: 'countertop', recall: false, filtration: false, specs: null },
  { id: 'fountric-qrd21-01e', name: 'Fountric QRD21-01E UF', image: 'fountric-white', alternative: null, source: null, type: 'countertop', recall: false, filtration: false, specs: null },
] as const;
