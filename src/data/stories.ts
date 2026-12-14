import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'pot'
  | 'utensils'
  | 'coffee'
  | 'package'
  | 'flame'
  | 'sparkles'
  | 'chef'
  | 'layers';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-granite',
    title: 'سرویس قابلمه',
    icon: 'pot',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس گرانیتی ۱۰ پارچه مدل دنا',
        caption: 'پوشش نچسب چندلایه با درب پیرکس و دسته‌های استیل مناسب پخت روزمره.',
        accentLabel: 'ظروف پخت‌وپز',
        targetProductId: 'cookware-granite-10pc',
        gradientClass: 'from-[#1c1c1e] via-[#2c2c2f] to-[#4e4e52]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و فروش عمده و جزئی',
        caption: 'بررسی تفاوت سرویس ۷ پارچه، ۱۰ پارچه و پک همکاری در صفحه محصول.',
        accentLabel: 'تنوع سفارش',
        targetProductId: 'cookware-granite-10pc',
        gradientClass: 'from-[#1c1c1e] via-[#2c2c2f] to-[#555558]',
      },
    ],
  },
  {
    id: 'story-dowry',
    title: 'پکیج جهیزیه',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'چیدمان یکدست جهیزیه عروس',
        caption: 'ترکیب سرویس قابلمه، سرویس چینی ۲۴ پارچه و چای‌ساز استیل با هارمونی رنگی.',
        accentLabel: 'ملزومات جهیزیه',
        targetProductId: 'dowry-complete-package-silver',
        gradientClass: 'from-[#1c1c1e] via-[#2c2c2f] to-[#4e4e52]',
      },
    ],
  },
  {
    id: 'story-porcelain',
    title: 'سرویس چینی',
    icon: 'utensils',
    slides: [
      {
        id: 'st-3-1',
        headline: 'چینی دورپلاتین نقش‌جهان',
        caption: 'عرضه شده در ست‌های ۶ نفره (۲۴ پارچه) و ۱۲ نفره (۴۸ پارچه) با لعاب شفاف.',
        accentLabel: 'غذاخوری و پذیرایی',
        targetProductId: 'dinnerware-porcelain-24pc',
        gradientClass: 'from-[#1c1c1e] via-[#2c2c2f] to-[#4e4e52]',
      },
    ],
  },
  {
    id: 'story-samovar',
    title: 'چای‌ساز استیل',
    icon: 'coffee',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-4-1',
        headline: 'چای‌ساز دو طبقه استیل و مشکی',
        caption: 'طراحی سماوری با قوری استیل و شیر اهرمی در دو ظرفیت ۲.۵ و ۳.۲ لیتر.',
        accentLabel: 'تجهیزات برقی',
        targetProductId: 'appliance-steel-samovar-kettle',
        gradientClass: 'from-[#1c1c1e] via-[#2c2c2f] to-[#555558]',
      },
    ],
  },
  {
    id: 'story-espresso',
    title: 'اسپرسوساز',
    icon: 'flame',
    slides: [
      {
        id: 'st-5-1',
        headline: 'اسپرسوساز رومیزی استیل',
        caption: 'بدنه استیل برس‌خورده، نازل بخار و قوری شیشه‌ای مدرج برای صبحانه‌های خانگی.',
        accentLabel: 'قهوه و نوشیدنی',
        targetProductId: 'appliance-espresso-compact',
        gradientClass: 'from-[#1c1c1e] via-[#2c2c2f] to-[#4e4e52]',
      },
    ],
  },
  {
    id: 'story-knives',
    title: 'ست چاقو',
    icon: 'chef',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست چاقو و ابزار ۷ پارچه',
        caption: 'استند زاویه‌دار مشکی و استیل به همراه کفگیر و ملاقه کاربردی آشپزخانه.',
        accentLabel: 'ابزار آشپزخانه',
        targetProductId: 'dowry-knife-utensil-set',
        gradientClass: 'from-[#1c1c1e] via-[#2c2c2f] to-[#555558]',
      },
    ],
  },
  {
    id: 'story-wholesale',
    title: 'تأمین عمده',
    icon: 'package',
    slides: [
      {
        id: 'st-7-1',
        headline: 'عرضه کارتنی برای فروشگاه‌ها و آنلاین‌شاپ‌ها',
        caption: 'امکان انتخاب بسته‌های همکاری و کارتنی در کالاهای پرتقاضای نظم‌دهنده و ظروف.',
        accentLabel: 'فروش عمده اصفهان',
        targetProductId: 'tools-glass-jars-6pc',
        gradientClass: 'from-[#1c1c1e] via-[#2c2c2f] to-[#4e4e52]',
      },
    ],
  },
  {
    id: 'story-organizers',
    title: 'نظم‌دهنده',
    icon: 'layers',
    slides: [
      {
        id: 'st-8-1',
        headline: 'بانکه شیشه‌ای درب بامبو',
        caption: 'نگهداری تمیز و منظم حبوبات، ادویه و خشکبار با واشر آب‌بند سیلیکونی.',
        accentLabel: 'نظم کابینت',
        targetProductId: 'tools-glass-jars-6pc',
        gradientClass: 'from-[#1c1c1e] via-[#2c2c2f] to-[#4e4e52]',
      },
    ],
  },
];
