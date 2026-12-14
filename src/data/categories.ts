export type CategoryId =
  | 'all'
  | 'cookware'
  | 'dinnerware'
  | 'dowry'
  | 'appliances'
  | 'tools';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای نمونه فروشگاه کالای آشپزخانه اصفهان',
  },
  {
    id: 'cookware',
    title: 'ظروف پخت‌وپز',
    shortTitle: 'پخت‌وپز',
    description: 'سرویس قابلمه گرانیتی، تابه چدنی و زودپزهای استیل',
  },
  {
    id: 'dinnerware',
    title: 'غذاخوری و پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'سرویس چینی، قاشق و چنگال و ظروف سرو و پذیرایی',
  },
  {
    id: 'dowry',
    title: 'ملزومات جهیزیه',
    shortTitle: 'جهیزیه',
    description: 'پکیج‌ها و کالاهای منتخب برای چیدمان جهیزیه عروس',
  },
  {
    id: 'appliances',
    title: 'تجهیزات برقی آشپزخانه',
    shortTitle: 'تجهیزات برقی',
    description: 'چای‌ساز، اسپرسوساز، خردکن و مخلوط‌کن خانگی',
  },
  {
    id: 'tools',
    title: 'ابزار و نظم‌دهنده',
    shortTitle: 'ابزار و نظم',
    description: 'ست چاقو، کفگیر و ملاقه، بانکه و نظم‌دهنده‌های کابینت',
  },
];
