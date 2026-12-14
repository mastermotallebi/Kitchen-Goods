export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  location: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE_PATH = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'kitchen_goods_isfahan',
  persianName: 'کالای آشپزخانه اصفهان',
  latinName: 'Kitchen Goods',
  location: 'اصفهان',
  domainTitle: 'فروش عمده و جزئی لوازم آشپزخانه و جهیزیه',
  slogan: 'تنوع کامل، از جهیزیه عروس تا تأمین عمده',
  description:
    'پیش‌نمایش فروشگاه اینترنتی کالای آشپزخانه اصفهان (Kitchen Goods) برای عرضه عمده و جزئی انواع لوازم آشپزخانه، ملزومات جهیزیه، ظروف پخت‌وپز، ظروف غذاخوری و پذیرایی و تجهیزات کاربردی خانه و آشپزخانه.',
  previewNotice:
    'پیشنمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و وضعیت موجودی به‌صورت نمونه نمایش داده شده‌اند.',
  logoUrl: `${BASE_PATH}assets/aistudio/248611343_185350663782980_7284232448135494279_n_4e466ac4.jpg`,
  palette: {
    primary: '#4e4e52',
    primaryHover: '#1c1c1e',
    primarySoft: 'rgba(166, 166, 168, 0.24)',
    secondary: '#4e4e52',
    background: '#ececed',
    surface: '#ffffff',
    surfaceAlt: '#dfdfe1',
    text: '#1c1c1e',
    muted: '#555558',
    border: '#cfd0d2',
    dark: '#1c1c1e',
    darkElevated: '#2c2c2f',
  },
  searchKeywords: [
    'سرویس قابلمه گرانیتی',
    'سرویس چینی غذاخوری',
    'ملزومات جهیزیه',
    'چای‌ساز استیل',
    'اسپرسوساز خانگی',
    'ست چاقو و ابزار',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
