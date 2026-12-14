import heroKitchenwareImg from '../assets/images/hero_kitchenware_showcase_1797229747771.jpg';
import graniteCookwareImg from '../assets/images/product_granite_cookware_set_1797229748073.jpg';
import porcelainDinnerwareImg from '../assets/images/product_porcelain_dinnerware_1797229748309.jpg';
import steelKettleImg from '../assets/images/product_steel_kettle_teapot_1797229748402.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-dowry-checklist',
    title: 'چک‌لیست کاربردی خرید جهیزیه آشپزخانه بدون اقلام اضافه',
    excerpt:
      'چگونه برای ملزومات جهیزیه بین ظروف پخت‌وپز، غذاخوری و تجهیزات برقی اولویت‌بندی دقیق و اقتصادی داشته باشیم؟',
    content: [
      'در انتخاب وسایل آشپزخانه برای جهیزیه عروس، تمرکز بر اقلام پرکاربرد روزانه و هماهنگی رنگ و متریال، هم از شلوغی کابینت‌ها جلوگیری می‌کند و هم بودجه خرید را بهینه نگه می‌دارد.',
      'یک سرویس قابلمه استاندارد ۷ یا ۱۰ پارچه، یک سرویس چینی ۶ یا ۱۲ نفره متناسب با فضای مهمانی، سرویس قاشق و چنگال استیل و دو تا سه دستگاه برقی پرمصرف مانند چای‌ساز و خردکن، پایه اصلی آشپزخانه را تشکیل می‌دهند.',
      'در کالای آشپزخانه اصفهان (Kitchen Goods)، امکان مقایسه اقلام تک و پکیج‌های هماهنگ در یک نگاه برای خریداران جهیزیه و همکاران فروشگاهی فراهم شده است.',
    ],
    author: 'تحریریه کالای آشپزخانه اصفهان',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroKitchenwareImg,
    featured: true,
  },
  {
    id: 'art-granite-care',
    title: 'نکات نگهداری از ظروف گرانیتی و چدنی برای حفظ پوشش نچسب',
    excerpt: 'روش صحیح شست‌وشو، انتخاب قاشق مناسب و کنترل شعله برای افزایش عمر قابلمه و تابه.',
    content: [
      'برای جلوگیری از آسیب‌دیدن پوشش گرانیتی، پیش از شست‌وشو اجازه دهید ظرف کاملاً خنک شود و از اسکاچ نرم و کفگیر چوبی یا سیلیکونی استفاده کنید.',
      'تابه‌های چدنی نیز با خشک‌کردن کامل پس از شست‌وشو، کارایی و سطح یکنواخت خود را در پخت‌های طولانی حفظ می‌کنند.',
    ],
    author: 'بخش راهنمای خرید',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: graniteCookwareImg,
  },
  {
    id: 'art-porcelain-choice',
    title: 'تفاوت سرویس چینی ۶ نفره و ۱۲ نفره در چیدمان میز پذیرایی',
    excerpt: 'انتخاب تعداد پارچه مناسب بر اساس تعداد مهمانان و فضای نگهداری در بوفه یا کابینت.',
    content: [
      'سرویس ۲۴ پارچه (۶ نفره) برای استفاده روزمره زوج‌های جوان سبک و جمع‌وجور است، در حالی که ترکیب آن به عنوان سرویس ۱۲ نفره (۴۸ پارچه) پاسخ‌گوی مهمانی‌های خانوادگی خواهد بود.',
      'ظروف سفید با حاشیه پلاتینی ظریف به‌راحتی با انواع قاشق و چنگال استیل و ظروف سرو شیشه‌ای ست می‌شوند.',
    ],
    author: 'تحریریه کالای آشپزخانه اصفهان',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: porcelainDinnerwareImg,
  },
  {
    id: 'art-wholesale-tips',
    title: 'راهنمای خرید عمده لوازم آشپزخانه برای فروشگاه‌ها و آنلاین‌شاپ‌ها',
    excerpt: 'شناخت کالاهای پرفروش فصلی و مدیریت تنوع موجودی در فروش عمده و جزئی.',
    content: [
      'ترکیب کالاهای مصرفی پرفروش مانند بانکه‌های نظم‌دهنده و چای‌سازهای استیل با ست‌های جهیزیه، چرخه تأمین فروشگاه‌های لوازم خانگی و آنلاین‌شاپ‌ها را متعادل نگه می‌دارد.',
    ],
    author: 'بخش تأمین عمده اصفهان',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: steelKettleImg,
  },
];
