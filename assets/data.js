/**
 * salimihvac — تجهیزات گرمایشی و سرمایشی سلیمی
 * Centralized store config, categories, and full product catalog
 * Extracted faithfully from the Stitch design exports.
 */

window.STORE_CONFIG = {
  brand: 'salimihvac',
  brandFa: 'تجهیزات گرمایشی و سرمایشی سلیمی',
  phone: '09187902831',
  phoneHref: 'tel:09187902831',
  telegramUsername: 'salimihvac',
  address: 'کردستان، سنندج، خیابان انقلاب، نرسیده به تونل، جنب اداره تاکسیرانی',
  workingHours: 'شنبه تا پنجشنبه — ۰۹:۰۰ الی ۲۰:۰۰'
};

window.CATEGORIES = [
  {
    id: 'evaporative-coolers',
    name: 'کولر آبی',
    group: 'cooling',
    badge: 'تجهیزات سرمایشی تبخیری',
    description: 'عرضه مدل‌های پوشالی، سلولزی و پرتابل متناسب با کاربری‌های مسکونی و تجاری.',
    image: 'assets/images/prod_evaporative_cooler.jpg'
  },
  {
    id: 'air-conditioners',
    name: 'کولر گازی',
    group: 'cooling',
    badge: 'تهویه مطبوع سرمایشی و گرمایشی',
    description: 'انواع اسپلیت‌های دیواری و ایستاده در ظرفیت‌های مختلف برای منازل و دفاتر.',
    image: 'assets/images/prod_split_ac.jpg'
  },
  {
    id: 'mushroom-heaters',
    name: 'هیتر قارچی',
    group: 'heating',
    badge: 'گرمایش فضای باز',
    description: 'سیستم‌های گرمایشی فضای باز برای تراس، حیاط، کافه و فضاهای نیمه‌باز.',
    image: 'assets/images/prod_mushroom_heater.jpg'
  },
  {
    id: 'gas-heaters',
    name: 'بخاری گازی',
    group: 'heating',
    badge: 'گرمایش خانگی و اداری',
    description: 'انواع بخاری گازی دودکش‌دار و بدون دودکش متناسب با فضاهای مسکونی و اداری.',
    image: 'assets/images/prod_gas_heater.jpg'
  },
  {
    id: 'kerosene-heaters',
    name: 'بخاری نفتی',
    group: 'heating',
    badge: 'گرمایش مستقل و قابل حمل',
    description: 'مدل‌های قابل حمل و مخزن‌دار مناسب فضاهای فاقد انشعاب گاز شهری.',
    image: 'assets/images/prod_kerosene_heater.svg'
  },
  {
    id: 'industrial-heaters',
    name: 'هیتر کارگاهی و صنعتی',
    group: 'heating',
    badge: 'گرمایش صنعتی و فضاهای بزرگ',
    description: 'تجهیزات گرمایشی پرقدرت برای سوله‌ها، کارگاه‌ها و محیط‌های صنعتی بزرگ.',
    image: 'assets/images/prod_industrial_heater.jpg'
  }
];

window.PRODUCTS = [
  /* Featured / Core Catalog Items */
  {
    id: 'split-ac-residential',
    featured: true,
    catId: 'air-conditioners',
    category: 'کولر گازی',
    group: 'cooling',
    tag: 'اسپلیت دیواری',
    title: 'کولر گازی اسپلیت دیواری',
    shortDesc: 'مناسب فضاهای مسکونی و اداری با راندمان سرمایشی و گرمایشی پایدار.',
    fullDesc: 'انواع کولرهای گازی اسپلیت دیواری مناسب اتاق‌خواب، پذیرایی و دفاتر کار با عملکرد سرمایشی و گرمایشی پایدار. برای انتخاب ظرفیت مناسب متراژ محیط و استعلام قیمت روز با فروشگاه سلیمی تماس بگیرید یا از طریق تلگرام سفارش دهید.',
    image: 'assets/images/prod_split_ac.jpg',
    gallery: [
      'assets/images/prod_split_ac.jpg',
      'assets/images/hero_hvac_equipment.jpg',
      'assets/images/prod_evaporative_cooler.jpg',
      'assets/images/prod_industrial_heater.jpg'
    ],
    specs: [
      { key: 'نوع سیستم', value: 'اسپلیت دیواری (سرد و گرم)' },
      { key: 'ظرفیت سرمایشی / گرمایشی', value: 'مطابق مدل انتخابی — قابل استعلام' },
      { key: 'کاربری پیشنهادی', value: 'مسکونی، اداری و تجاری' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'evaporative-galvanized',
    featured: true,
    catId: 'evaporative-coolers',
    category: 'کولر آبی',
    group: 'cooling',
    tag: 'کولر آبی',
    title: 'کولر آبی بدنه گالوانیزه',
    shortDesc: 'طراحی مقاوم در برابر رطوبت، مناسب تهویه واحدهای مسکونی و تجاری.',
    fullDesc: 'کولر آبی با بدنه گالوانیزه مقاوم در برابر زنگ‌زدگی و رطوبت، مناسب نصب روی پشت‌بام و تراس برای واحدهای مسکونی، اداری و تجاری. موجود در ظرفیت‌های مختلف با امکان مشاوره تخصصی پیش از خرید.',
    image: 'assets/images/prod_evaporative_cooler.jpg',
    gallery: [
      'assets/images/prod_evaporative_cooler.jpg',
      'assets/images/hero_hvac_equipment.jpg',
      'assets/images/prod_split_ac.jpg'
    ],
    specs: [
      { key: 'جنس بدنه', value: 'ورق گالوانیزه مقاوم در برابر رطوبت' },
      { key: 'نوع واسط تبخیری', value: 'پوشالی و سلولزی (قابل انتخاب)' },
      { key: 'کاربری پیشنهادی', value: 'مسکونی، تجاری و اداری' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'mushroom-heater-steel',
    featured: true,
    catId: 'mushroom-heaters',
    category: 'هیتر قارچی',
    group: 'heating',
    tag: 'هیتر قارچی',
    title: 'هیتر قارچی فضای باز',
    shortDesc: 'گرمایش متمرکز برای تراس، حیاط، کافه و فضاهای باز تجاری.',
    fullDesc: 'هیتر قارچی با کلاهک بازتابنده حرارت، مناسب تراس، حیاط، روف‌گاردن، کافه‌ها و رستوران‌ها. مقاوم در برابر شرایط محیطی با پخش حرارت متمرکز در فضاهای باز و نیمه‌باز.',
    image: 'assets/images/prod_mushroom_heater.jpg',
    gallery: [
      'assets/images/prod_mushroom_heater.jpg',
      'assets/images/prod_gas_heater.jpg',
      'assets/images/hero_hvac_equipment.jpg'
    ],
    specs: [
      { key: 'نوع سوخت', value: 'گاز شهری یا کپسول (مطابق مدل)' },
      { key: 'جنس بدنه', value: 'استیل ضدزنگ مقاوم در فضای باز' },
      { key: 'کاربری پیشنهادی', value: 'کافه، رستوران، تراس و حیاط' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'industrial-fan-heater',
    featured: true,
    catId: 'industrial-heaters',
    category: 'هیتر کارگاهی و صنعتی',
    group: 'heating',
    tag: 'هیتر صنعتی',
    title: 'هیتر کارگاهی فن‌دار صنعتی',
    shortDesc: 'مناسب سوله‌ها، کارگاه‌ها و فضاهای صنعتی نیازمند گرمایش یکنواخت.',
    fullDesc: 'هیتر کارگاهی فن‌دار با گردش هوای گرم یکنواخت، طراحی‌شده برای کارگاه‌ها، تعمیرگاه‌ها، انبارها و فضاهای صنعتی نیمه‌باز و بزرگ با بدنه فلزی مستحکم.',
    image: 'assets/images/prod_industrial_heater.jpg',
    gallery: [
      'assets/images/prod_industrial_heater.jpg',
      'assets/images/hero_hvac_equipment.jpg',
      'assets/images/prod_gas_heater.jpg'
    ],
    specs: [
      { key: 'نوع سیستم', value: 'هیتر فن‌دار کارگاهی و صنعتی' },
      { key: 'ساختار بدنه', value: 'فولادی مستحکم با محافظ جلو' },
      { key: 'کاربری پیشنهادی', value: 'سوله، کارگاه، تعمیرگاه و انبار' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'gas-heater-standard',
    featured: false,
    catId: 'gas-heaters',
    category: 'بخاری گازی',
    group: 'heating',
    tag: 'بخاری گازی',
    title: 'بخاری گازی دودکش‌دار و بدون دودکش',
    shortDesc: 'تنوع مدل‌های خانگی و اداری با ایمنی و بازده حرارتی مناسب.',
    fullDesc: 'انواع بخاری‌های گازی دودکش‌دار برای فضاهای مسکونی و مدل‌های بدون دودکش مناسب محیط‌های دارای تهویه استاندارد، در ابعاد و ظرفیت‌های گوناگون.',
    image: 'assets/images/prod_gas_heater.jpg',
    gallery: [
      'assets/images/prod_gas_heater.jpg',
      'assets/images/hero_hvac_equipment.jpg',
      'assets/images/prod_mushroom_heater.jpg'
    ],
    specs: [
      { key: 'نوع دودکش', value: 'دودکش‌دار و بدون دودکش' },
      { key: 'ایمنی', value: 'سیستم ایمنی استاندارد (مطابق مدل)' },
      { key: 'کاربری پیشنهادی', value: 'پذیرایی، اتاق خواب و دفاتر' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'kerosene-portable',
    featured: false,
    catId: 'kerosene-heaters',
    category: 'بخاری نفتی',
    group: 'heating',
    tag: 'خانگی و قابل حمل',
    title: 'بخاری نفتی قابل حمل',
    shortDesc: 'مناسب فضاهای فاقد لوله‌کشی گاز، کارگاه‌ها و مناطق سردسیر.',
    fullDesc: 'بخاری نفتی فتیله‌ای و قابل جابه‌جایی آسان، مناسب منازل، ویلاها، مناطق سردسیر و فضاهای فاقد انشعاب گاز شهری با مصرف بهینه سوخت.',
    image: 'assets/images/prod_kerosene_heater.svg',
    gallery: [
      'assets/images/prod_kerosene_heater.svg',
      'assets/images/prod_gas_heater.jpg',
      'assets/images/prod_industrial_heater.jpg'
    ],
    specs: [
      { key: 'نوع سوخت', value: 'نفت سفید' },
      { key: 'قابلیت حمل', value: 'پرتابل همراه با دسته ایمن' },
      { key: 'کاربری پیشنهادی', value: 'ویلا، منازل فاقد گاز و کارگاه' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },

  /* Additional Evaporative Coolers */
  {
    id: 'evap-top-discharge',
    featured: false,
    catId: 'evaporative-coolers',
    category: 'کولر آبی',
    group: 'cooling',
    tag: 'کولر آبی پوشالی',
    title: 'کولر آبی پوشالی بالازن',
    shortDesc: 'مناسب نصب روی پشت‌بام و تراس برای واحدهای مسکونی و اداری با بدنه گالوانیزه مقاوم.',
    fullDesc: 'کولر آبی پوشالی بالازن با بدنه گالوانیزه مقاوم در برابر شرایط آب‌وهوایی، طراحی شده برای اتصال به کانال عمودی واحدهای مسکونی و اداری.',
    image: 'assets/images/prod_evaporative_cooler.jpg',
    specs: [
      { key: 'جهت خروجی', value: 'بالازن (عمودی)' },
      { key: 'واسط تبخیری', value: 'پوشال استاندارد' },
      { key: 'کاربری پیشنهادی', value: 'پشت‌بام و تراس ساختمان' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'evap-cellulose',
    featured: false,
    catId: 'evaporative-coolers',
    category: 'کولر آبی',
    group: 'cooling',
    tag: 'کولر آبی سلولزی',
    title: 'کولر آبی پد سلولزی',
    shortDesc: 'مجهز به پدهای سلولزی با راندمان تبخیر بالا و توزیع یکنواخت جریان هوای خنک.',
    fullDesc: 'کولر آبی مجهز به پد سلولزی فشرده با راندمان خنک‌کنندگی بالا، جذب آب یکنواخت و طول عمر بیشتر در مقایسه با مدل‌های سنتی.',
    image: 'assets/images/prod_evaporative_cooler.jpg',
    specs: [
      { key: 'واسط تبخیری', value: 'پد سلولزی با راندمان بالا' },
      { key: 'توزیع هوا', value: 'یکنواخت و مداوم' },
      { key: 'کاربری پیشنهادی', value: 'مسکونی، اداری و فروشگاهی' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'evap-portable',
    featured: false,
    catId: 'evaporative-coolers',
    category: 'کولر آبی',
    group: 'cooling',
    tag: 'کولر آبی پرتابل',
    title: 'کولر آبی پرتابل چرخ‌دار',
    shortDesc: 'قابل جابه‌جایی بدون نیاز به کانال‌کشی، مناسب مغازه‌ها، غرفه‌ها و اتاق‌های مجزا.',
    fullDesc: 'کولر آبی چرخ‌دار و قابل حمل بدون نیاز به کانال‌کشی یا نصب ثابت، گزینه‌ای کاربردی برای مغازه‌ها، غرفه‌های نمایشگاهی و اتاق‌های کار.',
    image: 'assets/images/prod_evaporative_cooler.jpg',
    specs: [
      { key: 'نصب', value: 'بدون نیاز به کانال‌کشی' },
      { key: 'قابلیت حمل', value: 'دارای چرخ‌های مقاوم' },
      { key: 'کاربری پیشنهادی', value: 'مغازه، غرفه و اتاق مجزا' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'evap-side-discharge',
    featured: false,
    catId: 'evaporative-coolers',
    category: 'کولر آبی',
    group: 'cooling',
    tag: 'کولر آبی',
    title: 'کولر آبی دریچه بغل',
    shortDesc: 'طراحی استاندارد جهت اتصال مستقیم به کانال‌کشی افقی واحدهای مسکونی و تجاری.',
    fullDesc: 'کولر آبی دریچه بغل با طراحی کلاسیک و دسترسی ساده برای سرویس فصلی، مناسب اتصال مستقیم به کانال‌کشی افقی ساختمان.',
    image: 'assets/images/prod_evaporative_cooler.jpg',
    specs: [
      { key: 'جهت خروجی', value: 'بغل‌زن (افقی)' },
      { key: 'دسترسی سرویس', value: 'پنل‌های جانبی بازشو' },
      { key: 'کاربری پیشنهادی', value: 'واحدهای مسکونی و تجاری' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'evap-high-capacity',
    featured: false,
    catId: 'evaporative-coolers',
    category: 'کولر آبی',
    group: 'cooling',
    tag: 'ظرفیت بالا',
    title: 'کولر آبی ظرفیت بالا',
    shortDesc: 'مناسب سالن‌ها، کارگاه‌ها و فضاهای با متراژ بالا نیازمند هوادهی قدرتمند.',
    fullDesc: 'کولر آبی ظرفیت بالا با قدرت هوادهی مناسب برای سالن‌های بزرگ، کارگاه‌ها، مساجد و محیط‌های تجاری پررفت‌وآمد.',
    image: 'assets/images/prod_evaporative_cooler.jpg',
    specs: [
      { key: 'رده ظرفیت', value: 'ظرفیت بالا (هوادهی قوی)' },
      { key: 'ساختار بدنه', value: 'ورق ضخیم مقاوم' },
      { key: 'کاربری پیشنهادی', value: 'سالن، کارگاه و فضای بزرگ' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'evap-balcony',
    featured: false,
    catId: 'evaporative-coolers',
    category: 'کولر آبی',
    group: 'cooling',
    tag: 'کولر آبی',
    title: 'کولر آبی بالکنی و کوچک',
    shortDesc: 'ابعاد جمع‌وجور برای فضاهای محدود، مغازه‌های کوچک و کیوسک‌های کاری.',
    fullDesc: 'مدل جمع‌وجور و کم‌جا برای نصب در بالکن، کیوسک‌های کاری و فضاهای با متراژ محدود.',
    image: 'assets/images/prod_evaporative_cooler.jpg',
    specs: [
      { key: 'ابعاد', value: 'کم‌جا و جمع‌وجور' },
      { key: 'مصرف آب و برق', value: 'اقتصادی و متناسب با فضا' },
      { key: 'کاربری پیشنهادی', value: 'بالکن، کیوسک و مغازه کوچک' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },

  /* Additional Air Conditioners */
  {
    id: 'ac-inverter',
    featured: false,
    catId: 'air-conditioners',
    category: 'کولر گازی',
    group: 'cooling',
    tag: 'کم‌مصرف',
    title: 'کولر گازی اسپلیت اینورتر',
    shortDesc: 'مجهز به کمپرسور دور متغیر جهت مدیریت مصرف انرژی در کارکرد طولانی‌مدت.',
    fullDesc: 'کولر گازی اسپلیت اینورتر با کمپرسور دور متغیر، صدای کم و راندمان انرژی بالا برای استفاده طولانی‌مدت در منازل و دفاتر.',
    image: 'assets/images/prod_split_ac.jpg',
    specs: [
      { key: 'نوع کمپرسور', value: 'اینورتر دور متغیر' },
      { key: 'عملکرد', value: 'سرمایش و گرمایش چهارفصل' },
      { key: 'کاربری پیشنهادی', value: 'منازل، دفاتر و محیط‌های کم‌مصرف' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'ac-standing',
    featured: false,
    catId: 'air-conditioners',
    category: 'کولر گازی',
    group: 'cooling',
    tag: 'ایستاده',
    title: 'کولر گازی ایستاده سالنی',
    shortDesc: 'طراحی شده برای فروشگاه‌ها، سالن‌ها و فضاهای تجاری با پرتاب باد قوی.',
    fullDesc: 'کولر گازی ایستاده سالنی با پرتاب باد قوی و ظرفیت سرمایشی بالا، انتخاب مناسب برای فروشگاه‌ها، رستوران‌ها و سالن‌های همایش.',
    image: 'assets/images/prod_split_ac.jpg',
    specs: [
      { key: 'نوع نصب', value: 'ایستاده روی زمین' },
      { key: 'پرتاب باد', value: 'قوی و مناسب فضاهای وسیع' },
      { key: 'کاربری پیشنهادی', value: 'فروشگاه، سالن و محیط تجاری' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'ac-portable',
    featured: false,
    catId: 'air-conditioners',
    category: 'کولر گازی',
    group: 'cooling',
    tag: 'کولر گازی',
    title: 'کولر گازی پرتابل و یکپارچه',
    shortDesc: 'گزینه مناسب برای فضاهایی که امکان نصب پنل خارجی مجزا در آن‌ها وجود ندارد.',
    fullDesc: 'کولر گازی یکپارچه و قابل حمل بدون نیاز به لوله‌کشی طولانی یا نصب یونیت خارجی در نما.',
    image: 'assets/images/prod_split_ac.jpg',
    specs: [
      { key: 'ساختار', value: 'یکپارچه و قابل جابه‌جایی' },
      { key: 'نصب', value: 'سریع و بدون پنل خارجی مجزا' },
      { key: 'کاربری پیشنهادی', value: 'دفاتر موقت و واحدهای بدون بالکن' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },

  /* Additional Mushroom Heaters */
  {
    id: 'mushroom-umbrella',
    featured: false,
    catId: 'mushroom-heaters',
    category: 'هیتر قارچی',
    group: 'heating',
    tag: 'پایه بلند',
    title: 'هیتر قارچی کلاهک چتری',
    shortDesc: 'طراحی با کلاهک بازتابنده حرارت برای گرمایش متمرکز اطراف میزهای فضای باز.',
    fullDesc: 'هیتر قارچی پایه بلند با کلاهک چتری بازتابنده جهت هدایت گرما به سمت پایین و گرم کردن یکنواخت اطراف میزهای تراس و کافه.',
    image: 'assets/images/prod_mushroom_heater.jpg',
    specs: [
      { key: 'نوع کلاهک', value: 'چتری بازتابنده حرارت' },
      { key: 'ارتفاع', value: 'استاندارد پایه بلند' },
      { key: 'کاربری پیشنهادی', value: 'کافه، رستوران و حیاط' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'mushroom-compact',
    featured: false,
    catId: 'mushroom-heaters',
    category: 'هیتر قارچی',
    group: 'heating',
    tag: 'تراس و بالکن',
    title: 'هیتر فضای باز جمع‌وجور',
    shortDesc: 'مناسب تراس‌های مسکونی و فضاهای نیمه‌باز با جابه‌جایی آسان.',
    fullDesc: 'مدل جمع‌وجور هیتر فضای باز برای تراس‌های مسکونی و بالکن‌ها با اشغال فضای کم و نگهداری ساده.',
    image: 'assets/images/prod_mushroom_heater.jpg',
    specs: [
      { key: 'ابعاد', value: 'جمع‌وجور و مناسب تراس' },
      { key: 'جابه‌جایی', value: 'آسان و ایمن' },
      { key: 'کاربری پیشنهادی', value: 'تراس مسکونی و بالکن' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },

  /* Additional Gas Heaters */
  {
    id: 'gas-flueless',
    featured: false,
    catId: 'gas-heaters',
    category: 'بخاری گازی',
    group: 'heating',
    tag: 'بدون دودکش',
    title: 'بخاری گازی بدون دودکش دیواری و زمینی',
    shortDesc: 'مناسب دفاتر، مغازه‌ها و فضاهای دارای تهویه مناسب بدون نیاز به مسیر دودکش.',
    fullDesc: 'بخاری گازی بدون دودکش با نصب دیواری یا زمینی، مناسب مغازه‌ها و فضاهای دارای تهویه مناسب که فاقد لوله دودکش هستند.',
    image: 'assets/images/prod_gas_heater.jpg',
    specs: [
      { key: 'نوع نصب', value: 'دیواری و زمینی' },
      { key: 'نیاز به دودکش', value: 'ندارد (مناسب فضاهای دارای تهویه)' },
      { key: 'کاربری پیشنهادی', value: 'دفاتر و مغازه‌ها' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'gas-fireplace',
    featured: false,
    catId: 'gas-heaters',
    category: 'بخاری گازی',
    group: 'heating',
    tag: 'دودکش‌دار',
    title: 'بخاری گازی طرح شومینه',
    shortDesc: 'ظرفیت گرمایشی مناسب سالن‌های بزرگ با نمای شعله گسترده و بدنه مقاوم.',
    fullDesc: 'بخاری گازی طرح شومینه با نمای شیشه‌ای بزرگ، شعله زیبا و قدرت گرمایشی بالا مناسب سالن‌های پذیرایی بزرگ.',
    image: 'assets/images/prod_gas_heater.jpg',
    specs: [
      { key: 'طراحی', value: 'طرح شومینه با شیشه سکوریت' },
      { key: 'خروجی دودکش', value: 'استاندارد' },
      { key: 'کاربری پیشنهادی', value: 'سالن‌های پذیرایی بزرگ' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'gas-compact',
    featured: false,
    catId: 'gas-heaters',
    category: 'بخاری گازی',
    group: 'heating',
    tag: 'بخاری گازی',
    title: 'بخاری گازی اتاقی ابعاد کوچک',
    shortDesc: 'مناسب اتاق‌های خواب، واحدهای کوچک و فضاهای اداری با اشغال فضای کم.',
    fullDesc: 'بخاری گازی با ابعاد استاندارد و کم‌جا برای گرمایش اتاق‌های خواب و فضاهای اداری کوچک.',
    image: 'assets/images/prod_gas_heater.jpg',
    specs: [
      { key: 'ابعاد', value: 'کوچک و کم‌جا' },
      { key: 'نوع مصرف', value: 'گاز شهری با شعله قابل تنظیم' },
      { key: 'کاربری پیشنهادی', value: 'اتاق خواب و دفاتر کوچک' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },

  /* Additional Kerosene Heaters */
  {
    id: 'kerosene-carburetor',
    featured: false,
    catId: 'kerosene-heaters',
    category: 'بخاری نفتی',
    group: 'heating',
    tag: 'کاربراتوری',
    title: 'بخاری نفتی کاربراتوری دودکش‌دار',
    shortDesc: 'مجهز به خروجی دودکش استاندارد برای گرمایش مداوم و پایدار فضاهای بسته.',
    fullDesc: 'بخاری نفتی کاربراتوری مجهز به خروجی دودکش استاندارد برای استفاده طولانی‌مدت در مناطق سردسیر و فضاهای بسته.',
    image: 'assets/images/prod_kerosene_heater.svg',
    specs: [
      { key: 'سیستم سوخت', value: 'کاربراتوری دقیق' },
      { key: 'دودکش', value: 'دارای خروجی دودکش استاندارد' },
      { key: 'کاربری پیشنهادی', value: 'منازل سردسیر و ویلاها' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'kerosene-large-tank',
    featured: false,
    catId: 'kerosene-heaters',
    category: 'بخاری نفتی',
    group: 'heating',
    tag: 'کارگاهی',
    title: 'بخاری نفتی مخزن بزرگ',
    shortDesc: 'ساختار مستحکم و مخزن با ظرفیت بالا برای کارگاه‌ها و فضاهای نیمه‌صنعتی.',
    fullDesc: 'بخاری نفتی با مخزن ظرفیت بالا و بدنه ضخیم، مناسب کارگاه‌ها، انبارها و محیط‌های نیازمند گرمایش مستمر.',
    image: 'assets/images/prod_kerosene_heater.svg',
    specs: [
      { key: 'ظرفیت مخزن', value: 'مخزن بزرگ با کارکرد طولانی' },
      { key: 'بدنه', value: 'فولادی مستحکم' },
      { key: 'کاربری پیشنهادی', value: 'کارگاه و فضای نیمه‌صنعتی' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },

  /* Additional Industrial Heaters */
  {
    id: 'industrial-jet-heater',
    featured: false,
    catId: 'industrial-heaters',
    category: 'هیتر کارگاهی و صنعتی',
    group: 'heating',
    tag: 'جت هیتر',
    title: 'جت هیتر پرتابل کارگاهی',
    shortDesc: 'گرمایش سریع و متمرکز برای پروژه‌های ساختمانی، انبارها و گلخانه‌ها.',
    fullDesc: 'جت هیتر قابل حمل با گرمایش سریع و پرتاب باد گرم قدرتمند، مناسب پروژه‌های عمرانی، گلخانه‌ها و انبارها.',
    image: 'assets/images/prod_industrial_heater.jpg',
    specs: [
      { key: 'نوع سیستم', value: 'جت هیتر پرتابل' },
      { key: 'سرعت گرمایش', value: 'سریع و متمرکز' },
      { key: 'کاربری پیشنهادی', value: 'پروژه ساختمانی، انبار و گلخانه' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  },
  {
    id: 'industrial-standing-furnace',
    featured: false,
    catId: 'industrial-heaters',
    category: 'هیتر کارگاهی و صنعتی',
    group: 'heating',
    tag: 'کوره هوای گرم',
    title: 'هیتر صنعتی ایستاده سوله‌ای',
    shortDesc: 'طراحی شده برای تامین گرمایش سالن‌های تولید، مرغداری‌ها و سوله‌های بزرگ.',
    fullDesc: 'کوره هوای گرم و هیتر صنعتی ایستاده جهت تامین گرمایش یکنواخت سوله‌ها، سالن‌های تولید و فضاهای با متراژ بالا.',
    image: 'assets/images/prod_industrial_heater.jpg',
    specs: [
      { key: 'نوع سیستم', value: 'کوره هوای گرم ایستاده' },
      { key: 'پرتاب حرارت', value: 'قدرتمند و یکنواخت' },
      { key: 'کاربری پیشنهادی', value: 'سالن تولید و سوله بزرگ' },
      { key: 'وضعیت عرضه', value: 'استعلام موجودی از فروشگاه' }
    ]
  }
];
