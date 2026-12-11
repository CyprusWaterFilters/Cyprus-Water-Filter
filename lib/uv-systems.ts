export const uvSystems = [
  {
    id: 'uv-c-led-flow-sensor',
    name: 'UV-C LED · Flow Sensor',
    installation: 250,
    descriptionEl: 'Μονάδα απολύμανσης νερού με LED UV-C και ενσωματωμένο αισθητήρα ροής. Ενεργοποιείται όταν περνά νερό, χωρίς συμβατική λάμπα υδραργύρου.',
    descriptionEn: 'UV-C LED water disinfection unit with a built-in flow sensor. It switches on when water flows and does not use a conventional mercury lamp.',
    featuresEl: ['Ανοξείδωτο περίβλημα 304', 'Για συμβατά συστήματα φίλτρανσης κάτω πάγκου και αντίστροφης όσμωσης'],
    featuresEn: ['304 stainless-steel housing', 'For compatible under-sink filtration and reverse-osmosis systems'],
  },
  {
    id: 'ultrarays-philips-uv-c',
    name: 'UltraRays · Philips UV-C',
    installation: 170,
    descriptionEl: 'Σύστημα απολύμανσης νερού με λάμπα Philips UV-C και ανοξείδωτο θάλαμο. Διαθέτει φωτεινή και ηχητική ειδοποίηση δυσλειτουργίας.',
    descriptionEn: 'Water disinfection system with a Philips UV-C lamp and a stainless-steel chamber. It includes a visible and audible fault alert.',
    featuresEl: ['Θάλαμος από ανοξείδωτο ατσάλι 304', 'Επιλογή συστήματος ανάλογα με την απαιτούμενη παροχή νερού'],
    featuresEn: ['304 stainless-steel chamber', 'System selection depends on the required water flow'],
  },
] as const;
