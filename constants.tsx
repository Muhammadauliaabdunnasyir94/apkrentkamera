
import { Camera, Order, Transaction } from './types';

export const INITIAL_CAMERAS: Camera[] = [
  {
    id: '1',
    name: 'Sony Alpha A7 III',
    category: 'Mirrorless',
    pricePerDay: 350000,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 124,
    description: 'Sony A7 III adalah kamera mirrorless full-frame yang menawarkan keseimbangan sempurna antara fitur fotografi dan videografi profesional.',
    specs: { sensor: '24.2MP Full-Frame', video: '4K HDR (S-Log3)', burst: '10 fps Shooting', storage: 'Dual SD Card' }
  },
  {
    id: '2',
    name: 'Canon EOS R6 Mark II',
    category: 'Mirrorless',
    pricePerDay: 450000,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1619933529567-5978e580404e?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 98,
    description: 'Kamera hybrid bertenaga tinggi untuk performa tanpa kompromi dalam situasi apa pun.',
    specs: { sensor: '24.2MP Full-Frame', video: '4K 60p Uncropped', burst: '40 fps Electronic', storage: 'Dual UHS-II' }
  },
  {
    id: '3',
    name: 'Fujifilm X-T4',
    category: 'Mirrorless',
    pricePerDay: 180000,
    stock: 4,
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviews: 82,
    description: 'Desain retro yang cantik dengan performa modern yang luar biasa untuk video dan foto.',
    specs: { sensor: '26.1MP APS-C', video: '4K 60p 10-bit', burst: '15 fps Mechanical', storage: 'Dual SD Slot' }
  },
  {
    id: '4',
    name: 'Nikon Z6 II',
    category: 'Mirrorless',
    pricePerDay: 220000,
    stock: 2,
    image: 'https://images.unsplash.com/photo-1606132424101-ad2f8a127a85?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 56,
    description: 'Kecepatan luar biasa dengan prosesor ganda dan kemampuan pemfokusan yang cerdas.',
    specs: { sensor: '24.5MP Full-Frame', video: '4K 60p', burst: '14 fps', storage: 'CFexpress + SD' }
  },
  {
    id: '5',
    name: 'Panasonic Lumix S5 II',
    category: 'Mirrorless',
    pricePerDay: 210000,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 45,
    description: 'Kamera video-centric dengan phase hybrid autofocus yang luar biasa.',
    specs: { sensor: '24.2MP CMOS', video: '6K 30p 10-bit', burst: '30 fps', storage: 'Dual SD' }
  },
  {
    id: '6',
    name: 'Canon EOS 5D Mark IV',
    category: 'DSLR',
    pricePerDay: 250000,
    stock: 6,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 210,
    description: 'Legenda fotografi pernikahan. Ketahanan dan kualitas warna yang tiada banding.',
    specs: { sensor: '30.4MP Full-Frame', video: '4K 30p', burst: '7 fps', storage: 'CF + SD' }
  },
  {
    id: '7',
    name: 'Nikon D850',
    category: 'DSLR',
    pricePerDay: 300000,
    stock: 2,
    image: 'https://images.unsplash.com/photo-1516724562728-afc824a36e84?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviews: 132,
    description: 'Kamera DSLR terbaik yang pernah dibuat. Resolusi tinggi untuk studio dan landscape.',
    specs: { sensor: '45.7MP Full-Frame', video: '4K UHD', burst: '9 fps', storage: 'XQD + SD' }
  },
  {
    id: '8',
    name: 'Sony FE 24-70mm f/2.8 GM II',
    category: 'Lensa',
    pricePerDay: 150000,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviews: 89,
    description: 'Lensa zoom standar tertajam dari Sony. Ringan, cepat, dan bokeh yang menawan.',
    specs: { sensor: 'E-Mount Full Frame', video: 'Aperture f/2.8', burst: 'Fast AF', storage: 'Dust/Moisture Res.' }
  },
  {
    id: '9',
    name: 'DJI RS 3 Pro Gimbal',
    category: 'Aksesoris',
    pricePerDay: 120000,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviews: 67,
    description: 'Stabilizer kamera profesional untuk hasil video sinematik yang mulus.',
    specs: { sensor: 'Payload 4.5kg', video: 'LiDAR Focusing', burst: 'Automated Locks', storage: '12h Battery' }
  },
  {
    id: '10',
    name: 'GoPro Hero 11 Black',
    category: 'Aksesoris',
    pricePerDay: 75000,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    reviews: 156,
    description: 'Kamera aksi tangguh untuk petualangan ekstrem dengan stabilisasi HyperSmooth 5.0.',
    specs: { sensor: '27MP CMOS', video: '5.3K 60fps', burst: '10m Waterproof', storage: 'MicroSD Class 10' }
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-8821',
    customerId: 'CUST-001',
    cameraName: 'Sony Alpha A7 III',
    startDate: '2023-10-12',
    endDate: '2023-10-15',
    duration: 3,
    totalPrice: 1050000,
    method: 'Pickup',
    // Fix missing paymentMethod
    paymentMethod: 'Cash',
    status: 'Pending',
    timestamp: Date.now() - 3600000
  },
  {
    id: 'ORD-8819',
    customerId: 'CUST-002',
    cameraName: 'Canon EOS R6 Mark II',
    startDate: '2023-10-13',
    endDate: '2023-10-14',
    duration: 1,
    totalPrice: 450000,
    method: 'COD',
    // Fix missing paymentMethod
    paymentMethod: 'Transfer',
    status: 'Shipping',
    timestamp: Date.now() - 7200000
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'TR-001', type: 'Income', title: 'Sewa Sony A7III + Lensa', amount: 750000, category: 'Rental Income', date: '2023-10-12' },
  { id: 'TR-002', type: 'Expense', title: 'Servis Sensor Cleaning', amount: 250000, category: 'Maintenance', date: '2023-10-10' },
  { id: 'TR-003', type: 'Income', title: 'Sewa Lumix GH5 (3 Hari)', amount: 1200000, category: 'Rental Income', date: '2023-10-08' },
  { id: 'TR-004', type: 'Expense', title: 'Gaji Staff Admin', amount: 3500000, category: 'Operasional', date: '2023-10-05' }
];
