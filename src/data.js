import mirrorGaze from './assets/mirror-gaze.png';
import sitar from './assets/sitar.png';
import reclined from './assets/reclined.png';
import veiledLight from './assets/veiled-light.png';
import necklaceDetail from './assets/necklace-detail.png';
import productLipMascaraCompact from './assets/lipstick-mascara-compact.png';
import productRedLipstick from './assets/red-lipstick.png';
import productSet from './assets/product-set.png';
import productGoldCompact from './assets/gold-compact.png';

export const IMAGES = {
  mirrorGaze,
  sitar,
  reclined,
  veiledLight,
  necklaceDetail,
  productLipMascaraCompact,
  productRedLipstick,
  productSet,
  productGoldCompact,
};

export const NAV_LINKS = [
  { href: '#story', label: 'Story' },
  { href: '#services', label: 'Services' },
  { href: '#atelier', label: 'Atelier' },
  { href: '#words', label: 'Words' },
];

export const SERVICES = [
  {
    n: '01',
    title: 'Bridal Makeup & Draping',
    text: 'A face carried through candlelight and camera flash alike, matched to the weight of your jewels and the fall of your dupatta.',
  },
  {
    n: '02',
    title: 'Hairstyling & Jewellery Setting',
    text: 'Every tikka, jhoomar and kaleera set so it moves the way it was designed to — through vows, dances and long, warm nights.',
  },
  {
    n: '03',
    title: 'Mehndi Curation',
    text: 'Artists chosen so the story drawn on your hands matches the story of your day, from the first dot to the last trail.',
  },
  {
    n: '04',
    title: 'Trial & Rehearsal Sittings',
    text: 'Two full sittings before the day itself, so nothing about your wedding morning is a first attempt.',
  },
];

export const GALLERY = [
  { src: IMAGES.mirrorGaze, t: 'The Hand Mirror', s: 'Bridal look, first reveal', cls: 'g-1' },
  { src: IMAGES.sitar, t: 'The Sitar Bride', s: 'Where the first raga is played', cls: 'g-2' },
  { src: IMAGES.veiledLight, t: 'Veiled in Gold Light', s: 'Studio portrait', cls: 'g-3' },
  { src: IMAGES.necklaceDetail, t: 'Kundan & Uncut Emerald', s: 'Jewellery styling detail', cls: 'g-4' },
];

export const TESTIMONIALS = [
  {
    q: 'I did not recognise myself in the mirror — and then I did. It was still my face, just the most considered version of it I have ever seen.',
    n: 'Ayesha R., Bride',
  },
  {
    q: 'The trial sitting removed every anxiety I had. By the wedding morning, the whole team already knew exactly what I wanted without me saying a word.',
    n: 'Hania K., Bride',
  },
  {
    q: 'Our mehndi artist matched the motifs to my grandmother\u2019s old dupatta. Small detail, but it made the whole day feel like it belonged to our family.',
    n: 'Meherunnisa S., Bride',
  },
];

export const HALLMARKS = [
  { t: 'One artist, start to finish', d: 'The person who does your trial is the person who does your wedding morning.' },
  { t: 'Jewellery-first styling', d: 'Hair and makeup are built around your set, not layered on top of it as an afterthought.' },
  { t: 'A quiet, unhurried room', d: 'No overlapping bookings on your wedding morning — the studio is yours alone.' },
];
