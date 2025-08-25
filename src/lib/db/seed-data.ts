import type { NewProduct } from './schema';

/**
 * Sample Nike product data for seeding the database
 */
export const sampleNikeProducts: Omit<NewProduct, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Nike Air Max 270',
    price: '150.00',
    description: 'The Nike Air Max 270 delivers visible cushioning under every step. The design draws inspiration from Air Max icons, showcasing Nike\'s greatest innovation with its largest heel Air unit yet.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/air-max-270-mens-shoes-KkLcGR.png'
  },
  {
    name: 'Nike Air Force 1 \'07',
    price: '110.00',
    description: 'The radiance lives on in the Nike Air Force 1 \'07, the basketball original that puts a fresh spin on what you know best: durably stitched overlays, clean finishes and the perfect amount of flash.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/b7d9211c-26e7-431a-ac24-b0540fb3c00f/air-force-1-07-mens-shoes-jBrhbr.png'
  },
  {
    name: 'Nike Dunk Low',
    price: '100.00',
    description: 'Created for the hardwood but taken to the streets, the Nike Dunk Low returns with crisp overlays and original team colors. This basketball icon channels \'80s vibes with premium leather.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/61077282-1d6d-4c28-8b2f-57c7cf23b0c5/dunk-low-mens-shoes-5FQWGR.png'
  },
  {
    name: 'Nike React Infinity Run Flyknit 3',
    price: '160.00',
    description: 'A comfortable ride that\'s designed to help keep you running. Nike React technology is a lightweight, durable foam that delivers a smooth, responsive ride.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/33b8cc28-ba32-4c2b-aa4d-19de6d9fcd61/react-infinity-run-flyknit-3-mens-road-running-shoes-ZQGpHp.png'
  },
  {
    name: 'Nike Blazer Mid \'77 Vintage',
    price: '100.00',
    description: 'In the \'70s, Nike was the new shoe on the block. So new in fact, we were still breaking into the basketball scene and testing prototypes on the court. The Nike Blazer Mid \'77 Vintage brings you old-school basketball style.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/0cc36f09-df7e-44b0-875e-01eb7c9e2810/blazer-mid-77-vintage-mens-shoes-nw30B2.png'
  },
  {
    name: 'Nike Air Jordan 1 Low',
    price: '90.00',
    description: 'Inspired by the original that debuted in 1985, the Air Jordan 1 Low offers a clean, classic look that\'s familiar yet always fresh. It\'s made for casual wear with premium materials and Air cushioning.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/4f37fca8-6bce-43e7-ad07-f57ae3c13142/air-jordan-1-low-shoes-6Q1tFM.png'
  },
  {
    name: 'Nike Air Max 90',
    price: '120.00',
    description: 'Nothing as fly, nothing as comfortable, nothing as proven. The Nike Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU details.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/zwxes8uud05rkuei2jwz/air-max-90-mens-shoes-6n8dNV.png'
  },
  {
    name: 'Nike Pegasus 40',
    price: '130.00',
    description: 'A springy ride for every run, the Peg\'s familiar, just-for-you feel returns to help you accomplish your goals. This version has the same responsiveness and neutral support you love.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/fb7eda3c-5ac8-4d05-a18f-1c2c5e82e36e/air-zoom-pegasus-40-mens-road-running-shoes-Cx0tTs.png'
  },
  {
    name: 'Nike SB Dunk Low Pro',
    price: '95.00',
    description: 'The Nike SB Dunk Low Pro has the classic look you want with a comfortable feel that can take a beating. Durable suede and leather are built to withstand daily skateboarding.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/18f5b2a1-5d49-4b5c-9f47-4c4717def0b8/sb-dunk-low-pro-skate-shoes-ZLqrXF.png'
  },
  {
    name: 'Nike Air Max Plus',
    price: '170.00',
    description: 'Let your attitude shine in the Nike Air Max Plus, a Tuned Air experience that offers premium stability and unbelievable cushioning. Featuring the original Tuned Air technology.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/fb5aa78b-db8d-4020-a8eb-c99334e6c12d/air-max-plus-mens-shoes-Zx0ZtN.png'
  }
];