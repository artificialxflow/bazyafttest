import { WasteCategory, RecyclingCenter, Testimonial, UserReward } from '../types';

export const WASTE_CATEGORIES: WasteCategory[] = [
  {
    id: 'plastic',
    name: 'پلاستیک',
    icon: 'Bottle',
    color: 'emerald',
    badgeBg: 'bg-emerald-100',
    textColor: 'text-emerald-700',
    description: 'بطری‌های نوشیدنی، ظروف شوینده، نایلون و سبدهای پلاستیکی',
    examples: ['بطری آب و دلستر (PET)', 'ظروف مایع ظرفشویی', 'نایلون پاکیزه', 'سفره یکبارمصرف'],
    pointsPerKg: 120,
    cashPerKg: 15000,
    binColor: 'زرد'
  },
  {
    id: 'paper',
    name: 'کاغذ و کارتن',
    icon: 'FileText',
    color: 'blue',
    badgeBg: 'bg-blue-100',
    textColor: 'text-blue-700',
    description: 'کتاب، مجله، روزنامه، کارتن بسته‌بندی و پاکت‌های مقوایی',
    examples: ['کارتن‌های قهوه‌ای باکسی', 'دفتر و کتاب باطله', 'مجله و روزنامه', 'جعبه شیرینی و شانه تخم‌مرغ'],
    pointsPerKg: 80,
    cashPerKg: 10000,
    binColor: 'آبی'
  },
  {
    id: 'metal',
    name: 'فلزات',
    icon: 'Shield',
    color: 'amber',
    badgeBg: 'bg-amber-100',
    textColor: 'text-amber-700',
    description: 'قوطی کنسرو و نوشابه، ظروف آلومینیومی، آهن‌آلات و مس',
    examples: ['قوطی رانی و کمپوت', 'ظروف یکبارمصرف آلومینیومی', 'سیم و قطعات آهنی', 'شیرآلات فرسوده'],
    pointsPerKg: 250,
    cashPerKg: 35000,
    binColor: 'قرمز'
  },
  {
    id: 'glass',
    name: 'شیشه',
    icon: 'GlassWater',
    color: 'cyan',
    badgeBg: 'bg-cyan-100',
    textColor: 'text-cyan-700',
    description: 'بطری‌های شیشه‌ای ترشی، مربا، شیشه پنجره و ظروف بلور',
    examples: ['بطری‌های آبمیوه شیشه‌ای', 'ظروف مربا و ترشی', 'بلوریجات شکسته', 'شیشه ساده ساختمان'],
    pointsPerKg: 60,
    cashPerKg: 7000,
    binColor: 'سبز'
  },
  {
    id: 'electronic',
    name: 'الکترونیک',
    icon: 'Cpu',
    color: 'purple',
    badgeBg: 'bg-purple-100',
    textColor: 'text-purple-700',
    description: 'لوازم برقی اسقاطی، موبایل، باتری، سیم‌کشی و بوردهای الکترونیکی',
    examples: ['گوشی موبایل و شارژر', 'باتری‌های قلمی و لیتیومی', 'کیس کامپیوتر و لامپ کم‌مصرف', 'لوازم خانگی کوچک برقی'],
    pointsPerKg: 400,
    cashPerKg: 50000,
    binColor: 'خاکستری'
  },
  {
    id: 'bulky',
    name: 'وسایل حجم‌دار',
    icon: 'Package',
    color: 'orange',
    badgeBg: 'bg-orange-100',
    textColor: 'text-orange-700',
    description: 'مبلمان فرسوده، تشک، وسایل چوبی بزرگ و لوازم منزل اسقاطی',
    examples: ['مبل و صندلی چوبی/فلزی', 'تشک و کمد', 'فرش و موکت فرسوده', 'تخته و پالیت چوبی'],
    pointsPerKg: 100,
    cashPerKg: 12000,
    binColor: 'مشکی'
  },
  {
    id: 'organic',
    name: 'ارگانیک و تر',
    icon: 'Apple',
    color: 'lime',
    badgeBg: 'bg-lime-100',
    textColor: 'text-lime-700',
    description: 'پسماند غذایی، پوست میوه و سبزیجات برای تولید کمپوست شهری بابل',
    examples: ['پوست میوه و صیفی‌جات', 'تفاله چای و قهوه', 'بقایای غذا', 'شاخه و برگ درختان حیاط'],
    pointsPerKg: 50,
    cashPerKg: 5000,
    binColor: 'قهوه‌ای'
  }
];

export const BABOL_RECYCLING_CENTRES: RecyclingCenter[] = [
  {
    id: 'center-1',
    name: 'مرکز بازیافت سبز بابل',
    address: 'خیابان امیرکبیر، روبروی مدرس، پلاک ۱۲۴',
    neighborhood: 'امیرکبیر',
    distanceKm: 2.3,
    lat: 36.5492,
    lng: 52.6835,
    phone: '۰۱۱-۳۲۲۵۶۷۸۹',
    workingHours: '۸:۰۰ الی ۱۸:۰۰ (همه‌روزه)',
    acceptedTypes: ['plastic', 'paper', 'metal', 'glass', 'electronic'],
    rating: 4.8
  },
  {
    id: 'center-2',
    name: 'ایستگاه بازیافت البرز بابل',
    address: 'بلوار کاوه، نبش کوچه کاوه ۸، پلاک ۸۸',
    neighborhood: 'بلوار کاوه',
    distanceKm: 3.7,
    lat: 36.5410,
    lng: 52.6712,
    phone: '۰۱۱-۳۲۳۱۰۱۲۳',
    workingHours: '۸:۳۰ الی ۱۹:۳۰',
    acceptedTypes: ['plastic', 'paper', 'metal', 'bulky'],
    rating: 4.6
  },
  {
    id: 'center-3',
    name: 'اکو بازیافت شریعتی بابل',
    address: 'خیابان آزادی، بعد از چهارراه شریعتی، پلاک ۴۵۵',
    neighborhood: 'شریعتی',
    distanceKm: 5.1,
    lat: 36.5580,
    lng: 52.6920,
    phone: '۰۱۱-۳۲۳۳۴۴۵۵',
    workingHours: '۸:۰۰ الی ۲۰:۰۰',
    acceptedTypes: ['plastic', 'paper', 'glass', 'electronic', 'organic'],
    rating: 4.9
  },
  {
    id: 'center-4',
    name: 'مجتمع تفکیک پسماند مدرس بابل',
    address: 'بلوار مدرس، ورودی پارک شهدا، جنب ایستگاه اتوبوس',
    neighborhood: 'مدرس',
    distanceKm: 1.8,
    lat: 36.5455,
    lng: 52.6790,
    phone: '۰۱۱-۳۲۲۰۹۹۸۸',
    workingHours: '۷:۳۰ الی ۱۷:۳۰',
    acceptedTypes: ['plastic', 'paper', 'metal', 'electronic'],
    rating: 4.7
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'ساره محمدی',
    role: 'شهروند بابل (محله امیرکبیر)',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    content: 'خیلی راحت و سریع! زباله‌هامون رو جمع‌آوری کردن. حس خیلی خوبی داره که به محیط زیست شهر زیبامون بابل کمک می‌کنیم و در عوض اعتبار کیف‌‌پول دریافت می‌کنیم.',
    rating: 5
  },
  {
    id: '2',
    name: 'شرکت پاکان محیط مازندران',
    role: 'شرکت بازیافت طرف قرارداد',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
    content: 'از طریق این پلتفرم سفارش‌های بیشتری دریافت کردیم و مدیریت ناوگان خودروهای جمع‌آوری پسماند در سطح بابل بسیار ساده‌تر و بهینه‌تر شد.',
    rating: 5
  },
  {
    id: '3',
    name: 'مهدی رضایی',
    role: 'کاربر فعال بابل (محله شریعتی)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    content: 'امتیازهایی که می‌گیرم انگیزه‌ام رو بیشتر کرده. توی خریدهای سبز هم تخفیف می‌گیرم. سرویس فوق‌العاده‌ای برای مدیریت پسماند بابل هست.',
    rating: 5
  }
];

export const USER_REWARDS: UserReward[] = [
  {
    id: 'r1',
    title: 'کارت تخفیف ۵۰ هزار تومانی فروشگاه رفاه بابل',
    pointsRequired: 500,
    provider: 'فروشگاه‌های زنجیره‌ای رفاه بابل',
    category: 'خرید روزمره',
    iconName: 'ShoppingBag',
    discountCode: 'BABOL-REFAH-50'
  },
  {
    id: 'r2',
    title: 'کارت شارژ ناوگان حمل‌ونقل شهری بابل',
    pointsRequired: 300,
    provider: 'شهرداری بابل',
    category: 'حمل و نقل',
    iconName: 'Bus',
    discountCode: 'BABOL-TRANSIT-30'
  },
  {
    id: 'r3',
    title: 'بن تخفیف ۳۰ درصدی تهیه گل و نهال سبز',
    pointsRequired: 250,
    provider: 'گلخانه مرکزی بابل',
    category: 'محیط زیست',
    iconName: 'Flower2',
    discountCode: 'GREEN-PLANT-30'
  },
  {
    id: 'r4',
    title: 'واریز مستقیم نقدی به حساب بانکی (۱۰۰,۰۰۰ تومان)',
    pointsRequired: 1000,
    provider: 'پسماند بابل',
    category: 'تسویه نقدی',
    iconName: 'Wallet',
    discountCode: 'CASH-PAYOUT-100K'
  }
];

export const BABOL_NEIGHBORHOODS = [
  'امیرکبیر',
  'مدرس',
  'شریعتی',
  'بلوار کاوه',
  'خیابان نواب',
  'خیابان شریعتی',
  'خیابان معلم',
  'کمرپشت',
  'سبزه‌میدان بابل',
  'بلوار کشاورز',
  'گنج‌افروز',
  'میدان ولایت'
];
