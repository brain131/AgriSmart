// src/data/cropGuides.js
import {
  Droplets,
  Thermometer,
  Sprout,
  Mountain,
  Award,
  Layers,
} from 'lucide-react'

import avocadoImg from '../assets/avocado.jpeg'
import beansImg from '../assets/beans.jpeg'
import maizeImg from '../assets/maize.jpeg'
import onionImg from '../assets/onion.jpeg'
import potatoesImg from '../assets/potatoes.jpeg'
import tomatoesImg from '../assets/tomatoes.jpeg'
export const METRIC_ICONS = {
  Droplets,
  Thermometer,
  Sprout,
  Mountain,
  Award,
  Layers,
  
}

export function getMetricIcon(crop) {
  if (typeof crop?.metricIcon === 'function') return crop.metricIcon
  return METRIC_ICONS[crop?.metricIconName] || Sprout
}

export const DEFAULT_CROP_IMAGE = maizeImg
export const cropGuides = [
  {
    id: 'maize',
    badge: 'Currently Inspected',
    duration: '120-150 Days',
    category: 'CEREALS & GRAINS',
    zone: 'Highland & Medium',
    title: 'Maize (Mahindi)',
    varieties: 'H614 / Katumani / SC Duma 43',
    description:
      'National food security staple. Optimized for 30-40 bags per acre with high-tilth seedbed preparation.',
    metricIcon: Droplets,
    metricText: '600-1200mm',
    image: maizeImg,
    spacing: '75cm between rows x 25cm or 30cm between plants (1 seed per hole)',
    soil: 'Deep, well-drained loam with pH 5.5 - 6.8',
    steps: [
      'Prepare a fine, weed-free seedbed before onset of rains and incorporate organic manure.',
      'Plant certified seed at 4-6cm depth with DAP or recommended basal fertilizer.',
      'Weed early at 2-3 weeks after emergence and top-dress with CAN at knee-high stage.',
      'Scout weekly for fall armyworm and stalk borers; harvest once husks dry and grain moisture drops.',
    ],
  },
  {
    id: 'tomatoes',
    badge: '',
    duration: '75-90 Days',
    category: 'VEGETABLES',
    zone: 'Open & Greenhouse',
    title: 'Tomatoes (Nyanya)',
    varieties: 'Anna F1 / Rio Grande / Rambo F1',
    description:
      'High commercial value vegetable requiring precision stake trellising, nursery hygiene, and preventative...',
    metricIcon: Thermometer,
    metricText: '20-27°C',
    image: tomatoesImg,
    spacing: '60cm between rows x 45cm between plants',
    soil: 'Fertile, well-drained sandy-loam to loam with pH 6.0 - 6.8',
    steps: [
      'Raise healthy seedlings in a clean nursery bed or seedling trays for 3-4 weeks.',
      'Transplant in late afternoon or cloudy weather and water immediately.',
      'Stake or trellis indeterminate varieties early and prune excess suckers for airflow.',
      'Maintain consistent moisture and spray preventatively against late blight and early blight.',
    ],
  },
  {
    id: 'beans',
    badge: '',
    duration: '65-80 Days',
    category: 'LEGUMES & PULSES',
    zone: 'Short Rains Ready',
    title: 'Beans (Maharagwe)',
    varieties: 'Rosecoco / GLP 2 / Mwitemania',
    description:
      'Essential nitrogen-fixing crop for intercropping rotations. Highly responsive to phosphorus fertilizer...',
    metricIcon: Sprout,
    metricText: 'Biofix Inoculant',
    image: beansImg,
    spacing: '45cm - 50cm between rows x 10cm - 15cm between plants',
    soil: 'Well-drained loam with pH 6.0 - 6.5 and good aeration',
    steps: [
      'Apply phosphorus-rich fertilizer at planting; if using rhizobium inoculant, keep seed out of direct sun.',
      'Sow at 3-5cm depth into moist soil without waterlogging.',
      'Keep fields weed-free during the first 4-6 weeks before canopy closure.',
      'Harvest pods when they turn yellow/dry and cure thoroughly before threshing and storage.',
    ],
  },
  {
    id: 'potatoes',
    badge: '',
    duration: '90-120 Days',
    category: 'TUBERS',
    zone: 'Nyandarua & Meru',
    title: 'Potatoes (Viazi Mviringo)',
    varieties: 'Shangi / Dutch Robijn / Unica',
    description:
      'Top highland commercial crop. Requires certified disease-free seed tubers, rigorous earthing up...',
    metricIcon: Mountain,
    metricText: '1,600-2,800m',
    image: potatoesImg,
    spacing: '75cm between ridges x 30cm between tubers',
    soil: 'Loose, friable, well-drained volcanic or loam soil with pH 5.2 - 6.5',
    steps: [
      'Use chitted, certified disease-free seed tubers of uniform size.',
      'Plant in furrows at 8-10cm depth with manure and balanced fertilizer.',
      'Earth up soil around stems twice so developing tubers stay covered and do not turn green.',
      'Monitor for bacterial wilt and late blight; dehaulm tops 2 weeks before harvesting.',
    ],
  },
  {
    id: 'avocado',
    badge: '',
    duration: 'Perennial Tree',
    category: 'EXPORT FRUITS',
    zone: 'Central & Rift Valley',
    title: 'Avocado (Parachichi)',
    varieties: 'Hass Export Grade / Fuerte',
    description:
      'Global export powerhouse. Strict adherence to 5m x 5m or 6m x 6m spacing, certified rootstock grafting...',
    metricIcon: Award,
    metricText: 'Export Grade A',
    image: avocadoImg,
    spacing: '6m x 6m (standard) or 5m x 5m on well-managed blocks',
    soil: 'Deep, well-drained soil with zero standing water and pH 5.5 - 6.5',
    steps: [
      'Dig planting holes (e.g. 60cm x 60cm x 60cm), separating topsoil from subsoil.',
      'Mix well-decomposed manure with topsoil and plant grafted seedlings with graft union above soil.',
      'Mulch around the basin without touching the trunk directly, and water young trees regularly.',
      'Prune dead or crossing branches, control thrips/fruit fly, and harvest at proper dry-matter maturity.',
    ],
  },
  {
    id: 'onions',
    badge: '',
    duration: '120-160 Days',
    category: 'VEGETABLES',
    zone: 'Kajiado & Naivasha',
    title: 'Bulb Onions (Kitunguu)',
    varieties: 'Red Bombay / Red Creole / Jambar F1',
    description:
      'Profitable bulb production using precision raised beds, nursery transplant curing, drip fertigation, and...',
    metricIcon: Layers,
    metricText: 'Drip Preferred',
    image: onionImg,
    spacing: '30cm between rows (or dual rows on raised beds) x 8cm - 10cm between plants',
    soil: 'Well-drained sandy loam to loam with pH 6.0 - 6.8',
    steps: [
      'Raise nursery seedlings for 6-8 weeks until pencil-thick, then harden off before transplanting.',
      'Transplant onto raised beds or drip lines; avoid burying the bulb neck too deep.',
      'Keep weeds out early because onion canopies do not shade weeds well.',
      'Reduce irrigation as bulbs mature, then lift and cure bulbs before bagging.',
    ],
  },
]