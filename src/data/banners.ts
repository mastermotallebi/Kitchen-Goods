import type { CategoryId } from './categories';

import heroKitchenwareImg from '../assets/images/hero_kitchenware_showcase_1797229747771.jpg';
import graniteCookwareImg from '../assets/images/product_granite_cookware_set_1797229748073.jpg';
import porcelainDinnerwareImg from '../assets/images/product_porcelain_dinnerware_1797229748309.jpg';
import steelKettleImg from '../assets/images/product_steel_kettle_teapot_1797229748402.jpg';
import knifeUtensilImg from '../assets/images/product_knife_utensil_set_1797229748608.jpg';
import espressoApplianceImg from '../assets/images/product_espresso_appliance_1797229747785.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-dowry-collection',
    eyebrow: 'کالای آشپزخانه اصفهان · عمده و جزئی',
    title: 'تنوع کامل ظروف پخت‌وپز و جهیزیه',
    subtitle:
      'انتخابی یکدست از سرویس‌های قابلمه گرانیتی، چینی غذاخوری و تجهیزات آشپزخانه برای خانواده‌ها و همکاران فروشگاهی.',
    ctaLabel: 'مشاهده سرویس قابلمه ۱۰ پارچه',
    targetProductId: 'cookware-granite-10pc',
    image: heroKitchenwareImg,
    gradientBg: 'from-[#1c1c1e] via-[#2c2c2f] to-[#555558]',
  },
  {
    id: 'slide-dinnerware',
    eyebrow: 'ظروف غذاخوری و پذیرایی',
    title: 'سرویس‌های چینی و پذیرایی نقش‌جهان',
    subtitle:
      'ظروف غذاخوری سفید پلاتینیوم در چیدمان‌های ۶ و ۱۲ نفره با امکان سفارش جزئی و عمده.',
    ctaLabel: 'مشاهده ظروف پذیرایی',
    targetCategory: 'dinnerware',
    image: porcelainDinnerwareImg,
    gradientBg: 'from-[#1c1c1e] via-[#343437] to-[#68686b]',
  },
  {
    id: 'slide-appliances',
    eyebrow: 'تجهیزات برقی خانه و آشپزخانه',
    title: 'چای‌ساز استیل و اسپرسوساز رومیزی',
    subtitle:
      'طراحی هماهنگ استیل و مشکی برای کانتر آشپزخانه و پکیج‌های کامل جهیزیه عروس.',
    ctaLabel: 'مشاهده تجهیزات برقی',
    targetCategory: 'appliances',
    image: espressoApplianceImg,
    gradientBg: 'from-[#1c1c1e] via-[#2c2c2f] to-[#4e4e52]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-cookware',
    tag: 'پخت‌وپز روزمره',
    title: 'سرویس قابلمه و تابه',
    subtitle: 'گرانیتی، چدن و زودپز استیل',
    categoryId: 'cookware',
    image: graniteCookwareImg,
    surfaceGradient: 'from-[#1c1c1e] via-[#2c2c2f] to-[#4e4e52]',
  },
  {
    id: 'quad-dinnerware',
    tag: 'سرو و مهمانی',
    title: 'ظروف غذاخوری و پذیرایی',
    subtitle: 'سرویس چینی و قاشق چنگال',
    categoryId: 'dinnerware',
    image: porcelainDinnerwareImg,
    surfaceGradient: 'from-[#262629] via-[#404043] to-[#6e6e72]',
  },
  {
    id: 'quad-appliances',
    tag: 'برقی و نوشیدنی',
    title: 'چای‌ساز و اسپرسوساز',
    subtitle: 'تجهیزات کاربردی روی کانتر',
    categoryId: 'appliances',
    image: steelKettleImg,
    surfaceGradient: 'from-[#1c1c1e] via-[#2e2e31] to-[#555558]',
  },
  {
    id: 'quad-tools',
    tag: 'ابزار و نظم‌دهی',
    title: 'ست چاقو و نظم‌دهنده',
    subtitle: 'ابزار کارآمد آشپزخانه',
    categoryId: 'tools',
    image: knifeUtensilImg,
    surfaceGradient: 'from-[#232326] via-[#37373a] to-[#5a5a5e]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'kg-granite', name: 'Granite Cookware', subtitle: 'سرویس قابلمه و تابه نچسب' },
  { id: 'kg-porcelain', name: 'Porcelain Sets', subtitle: 'سرویس‌های چینی ۶ و ۱۲ نفره' },
  { id: 'kg-cutlery', name: '18/10 Cutlery', subtitle: 'قاشق و چنگال استیل ضدزنگ' },
  { id: 'kg-dowry', name: 'Dowry Bundles', subtitle: 'پکیج‌های منتخب جهیزیه عروس' },
  { id: 'kg-castiron', name: 'Cast Iron', subtitle: 'تابه‌های چدنی و گریل' },
  { id: 'kg-wholesale', name: 'Wholesale Supply', subtitle: 'تأمین عمده فروشگاهی اصفهان' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'kg-tea', name: 'Tea & Samovar', subtitle: 'چای‌ساز و کتری‌های استیل' },
  { id: 'kg-coffee', name: 'Coffee & Espresso', subtitle: 'اسپرسوساز و تجهیزات دم‌آوری' },
  { id: 'kg-knives', name: 'Chef Tools', subtitle: 'ست چاقو، کفگیر و ملاقه' },
  { id: 'kg-storage', name: 'Pantry Organizers', subtitle: 'بانکه شیشه‌ای و نظم‌دهنده' },
  { id: 'kg-serving', name: 'Serving Ware', subtitle: 'اردوخوری و ظروف پذیرایی' },
  { id: 'kg-appliances', name: 'Kitchen Electrics', subtitle: 'مخلوط‌کن، خردکن و غذاساز' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-dowry',
    title: 'پکیج‌های منتخب جهیزیه عروس',
    subtitle: 'چیدمان هماهنگ ظروف پخت‌وپز، پذیرایی و چای‌ساز استیل',
    categoryId: 'dowry',
    image: graniteCookwareImg,
  },
  {
    id: 'spot-dinnerware',
    title: 'ظروف غذاخوری و پذیرایی شیک',
    subtitle: 'سرویس‌های چینی پلاتینیوم، اردوخوری و ست‌های سرو',
    categoryId: 'dinnerware',
    image: porcelainDinnerwareImg,
  },
];
