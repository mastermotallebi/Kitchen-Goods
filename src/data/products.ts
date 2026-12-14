import type { CategoryId } from './categories';

import graniteCookwareImg from '../assets/images/product_granite_cookware_set_1797229748073.jpg';
import porcelainDinnerwareImg from '../assets/images/product_porcelain_dinnerware_1797229748309.jpg';
import steelKettleImg from '../assets/images/product_steel_kettle_teapot_1797229748402.jpg';
import knifeUtensilImg from '../assets/images/product_knife_utensil_set_1797229748608.jpg';
import espressoApplianceImg from '../assets/images/product_espresso_appliance_1797229747785.jpg';
import castIronPanSvg from '../assets/images/product_cast_iron_pan.svg';
import cutlerySetSvg from '../assets/images/product_cutlery_set.svg';
import glassJarsSvg from '../assets/images/product_glass_jars.svg';
import servingPlatterSvg from '../assets/images/product_serving_platter.svg';
import pressureCookerSvg from '../assets/images/product_pressure_cooker.svg';
import foodProcessorSvg from '../assets/images/product_food_processor.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'cookware-granite-10pc',
    title: 'سرویس قابلمه و تابه گرانیتی ۱۰ پارچه مدل دنا (نمونه)',
    englishModel: 'Dena Granite Cookware 10-Piece',
    brandName: 'Kitchen Goods',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: graniteCookwareImg,
    gallery: [graniteCookwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس پخت‌وپز با پوشش گرانیتی چندلایه، درب‌های پیرکس سوپاپ‌دار و دسته‌های استیل مناسب پخت روزانه و جهیزیه.',
    fullDescription:
      'این محصول نمونه برای نمایش انتخاب رنگ بدنه و تعداد پارچه در فروشگاه کالای آشپزخانه اصفهان طراحی شده است. بدنه آلومینیوم دایکست با پخش یکنواخت حرارت و پوشش نچسب گرانیتی، گزینه‌ای کاربردی برای مصرف خانگی و سبد فروشگاهی همکاران عمده است.',
    variants: [
      {
        id: 'dena-charcoal-10pc',
        label: 'ذغالی گرانیتی · ۱۰ پارچه کامل',
        colorName: 'ذغالی گرانیتی',
        colorHex: '#27272a',
        optionGroupLabel: 'تعداد پارچه و نوع عرضه',
        optionValue: '۱۰ پارچه · فروش جزئی',
        price: 7450000,
        originalPrice: 8200000,
        stock: 12,
        image: graniteCookwareImg,
      },
      {
        id: 'dena-stone-10pc',
        label: 'طوسی سنگی · ۱۰ پارچه کامل',
        colorName: 'طوسی سنگی',
        colorHex: '#7a7a7e',
        optionGroupLabel: 'تعداد پارچه و نوع عرضه',
        optionValue: '۱۰ پارچه · فروش جزئی',
        price: 7450000,
        originalPrice: 8200000,
        stock: 7,
        image: graniteCookwareImg,
      },
      {
        id: 'dena-charcoal-7pc',
        label: 'ذغالی گرانیتی · ۷ پارچه',
        colorName: 'ذغالی گرانیتی',
        colorHex: '#27272a',
        optionGroupLabel: 'تعداد پارچه و نوع عرضه',
        optionValue: '۷ پارچه · فروش جزئی',
        price: 5600000,
        stock: 5,
        image: graniteCookwareImg,
      },
      {
        id: 'dena-wholesale-3pack',
        label: 'ذغالی گرانیتی · پک همکاری ۳ سرویسه',
        colorName: 'ذغالی گرانیتی',
        colorHex: '#27272a',
        optionGroupLabel: 'تعداد پارچه و نوع عرضه',
        optionValue: 'بسته ۳ عددی (عمده)',
        price: 20400000,
        stock: 0,
        image: graniteCookwareImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'آلومینیوم دایکست با پوشش گرانیتی چندلایه' },
      { label: 'اقلام سرویس ۱۰ پارچه', value: '۳ عدد قابلمه درب‌دار، ۱ عدد شیرجوش و ۲ عدد تابه' },
      { label: 'نوع درب', value: 'شیشه سکوریت پیرکس با رینگ استیل و دریچه بخار' },
      { label: 'نوع دستگیره', value: 'استیل ضدزنگ پرچ‌شده مقاوم در برابر حرارت' },
      { label: 'نوع فروش (پیش‌نمایش)', value: 'عرضه تکی (جزئی) و پک همکاری (عمده)' },
    ],
    faqs: [
      {
        question: 'تفاوت سرویس ۷ پارچه و ۱۰ پارچه در این کالای نمونه چیست؟',
        answer: 'در نسخه ۱۰ پارچه یک قابلمه سایز بزرگ مهمانی و تابه دوطرفه/تک‌دسته اضافه همراه سرویس قرار دارد.',
      },
      {
        question: 'آیا امکان سفارش عمده برای فروشگاه‌های لوازم خانگی وجود دارد؟',
        answer: 'این صفحه پیش‌نمایش است و ساختار تنوع آن به‌گونه‌ای چیده شده که گزینه خرید جزئی و بسته همکاری عمده را هم‌زمان نمایش دهد.',
      },
    ],
  },
  {
    id: 'dinnerware-porcelain-24pc',
    title: 'سرویس غذاخوری چینی ۲۴ پارچه دورپلاتین مدل نقش‌جهان (نمونه)',
    englishModel: 'Naghsh-e-Jahan Porcelain 24-Piece',
    brandName: 'Kitchen Goods',
    categoryId: 'dinnerware',
    categoryLabel: 'غذاخوری و پذیرایی',
    image: porcelainDinnerwareImg,
    gallery: [porcelainDinnerwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'سرویس چینی سفید شفاف با حاشیه پلاتینی ظریف شامل بشقاب پلوخوری، خورشت‌خوری، پیش‌دستی، کاسه و دیس.',
    fullDescription:
      'طراحی ساده و ماندگار سرویس چینی دورپلاتین با لعاب براق و وزن متعادل، هم برای پذیرایی رسمی و هم برای چیدمان جهیزیه عروس مناسب است. در این پیش‌نمایش، ظرفیت ۶ نفره و ۱۲ نفره قابل انتخاب هستند.',
    variants: [
      {
        id: 'porcelain-white-6p',
        label: 'سفید پلاتینیوم · ۶ نفره (۲۴ پارچه)',
        colorName: 'سفید پلاتینیوم',
        colorHex: '#e4e4e7',
        optionGroupLabel: 'تعداد نفرات',
        optionValue: '۶ نفره · ۲۴ پارچه',
        price: 4950000,
        originalPrice: 5500000,
        stock: 15,
        image: porcelainDinnerwareImg,
      },
      {
        id: 'porcelain-white-12p',
        label: 'سفید پلاتینیوم · ۱۲ نفره (۴۸ پارچه)',
        colorName: 'سفید پلاتینیوم',
        colorHex: '#e4e4e7',
        optionGroupLabel: 'تعداد نفرات',
        optionValue: '۱۲ نفره · ۴۸ پارچه',
        price: 9400000,
        stock: 6,
        image: porcelainDinnerwareImg,
      },
      {
        id: 'porcelain-pearl-6p',
        label: 'کرم صدفی · ۶ نفره (۲۴ پارچه)',
        colorName: 'کرم صدفی',
        colorHex: '#d6d3d1',
        optionGroupLabel: 'تعداد نفرات',
        optionValue: '۶ نفره · ۲۴ پارچه',
        price: 5150000,
        stock: 4,
        image: porcelainDinnerwareImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'چینی سفید لعاب‌دار با حاشیه پلاتین' },
      { label: 'اجزای سرویس ۶ نفره', value: '۶ پلوخوری، ۶ خورشت‌خوری، ۶ پیش‌دستی، ۵ کاسه و ۱ دیس' },
      { label: 'شست‌وشو', value: 'قابل شست‌وشوی دستی؛ در مدل‌های دارای رینگ فلزی دمای ملایم توصیه می‌شود' },
      { label: 'کاربری', value: 'سرویس مهمانی، استفاده روزمره و جهیزیه' },
    ],
    faqs: [
      {
        question: 'آیا امکان تهیه تک‌تکه یا سرویس ۱۲ نفره هست؟',
        answer: 'در بخش انتخاب تعداد نفرات می‌توانید نسخه ۶ نفره یا ۱۲ نفره نمونه را با موجودی مجزا مشاهده کنید.',
      },
    ],
  },
  {
    id: 'appliance-steel-samovar-kettle',
    title: 'چای‌ساز دو طبقه استیل و مشکی با قوری و شیر استیل (نمونه)',
    englishModel: 'Dual Steel Tea Maker 2.5L',
    brandName: 'Kitchen Goods',
    categoryId: 'appliances',
    categoryLabel: 'تجهیزات برقی آشپزخانه',
    image: steelKettleImg,
    gallery: [steelKettleImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'چای‌ساز روهمی با بدنه استیل مات، قوری دم‌آوری هم‌جنس و کلید تنظیم حالت گرم‌نگهدار.',
    fullDescription:
      'چای‌ساز دو طبقه با طراحی الهام‌گرفته از سماورهای کلاسیک و بدنه مدرن استیل و مشکی مات، یکی از پرطرفدارترین اقلام ملزومات جهیزیه و مصرف روزانه خانواده‌هاست.',
    variants: [
      {
        id: 'kettle-steel-25l',
        label: 'استیل و مشکی · ظرفیت ۲.۵ لیتر (تکی)',
        colorName: 'استیل و مشکی',
        colorHex: '#52525b',
        optionGroupLabel: 'ظرفیت و نوع خرید',
        optionValue: '۲.۵ لیتر · تکی (جزئی)',
        price: 3850000,
        originalPrice: 4300000,
        stock: 10,
        image: steelKettleImg,
      },
      {
        id: 'kettle-steel-32l',
        label: 'استیل و مشکی · ظرفیت ۳.۲ لیتر (مهمانی)',
        colorName: 'استیل و مشکی',
        colorHex: '#27272a',
        optionGroupLabel: 'ظرفیت و نوع خرید',
        optionValue: '۳.۲ لیتر · تکی (جزئی)',
        price: 4450000,
        stock: 5,
        image: steelKettleImg,
      },
    ],
    specs: [
      { label: 'جنس کتری و قوری (نمونه)', value: 'استیل ضدزنگ ۳۰۴ با دستگیره عایق حرارت' },
      { label: 'ظرفیت کتری', value: '۲.۵ لیتر یا ۳.۲ لیتر (بسته به نسخه انتخابی)' },
      { label: 'امکانات نمونه', value: 'شیر خروجی اهرمی و کلید تغییر وضعیت جوش به گرم‌نگهدار' },
      { label: 'نوع تغذیه', value: 'برقی خانگی ۲۲۰ ولت' },
    ],
    faqs: [
      {
        question: 'تفاوت ظرفیت ۲.۵ و ۳.۲ لیتر برای چه تعداد نفر مناسب است؟',
        answer: 'مدل ۲.۵ لیتر برای مصرف روزانه خانواده و مدل ۳.۲ لیتر برای مهمانی‌ها و محیط‌های کاری مناسب‌تر است.',
      },
    ],
  },
  {
    id: 'dowry-knife-utensil-set',
    title: 'ست چاقوی آشپزخانه با استند استیل و کفگیر ملاقه ۷ پارچه (نمونه)',
    englishModel: 'Chef Block & Utensil Set 7-Piece',
    brandName: 'Kitchen Goods',
    categoryId: 'tools',
    categoryLabel: 'ابزار و نظم‌دهنده',
    image: knifeUtensilImg,
    gallery: [knifeUtensilImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'مجموعه ۵ عدد چاقوی برش روزمره درون استند زاویه‌دار مشکی و استیل به همراه کفگیر و ملاقه.',
    fullDescription:
      'این ست با ترکیب استند مشکی مات و استیل برس‌خورده، نظم کانتر آشپزخانه را حفظ کرده و نیازهای اصلی برش و سرو را در یک پکیج جمع‌وجور پوشش می‌دهد.',
    variants: [
      {
        id: 'knife-matte-black',
        label: 'مشکی و استیل · ست ۷ پارچه',
        colorName: 'مشکی و استیل',
        colorHex: '#18181b',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'ست ۷ پارچه با استند',
        price: 2680000,
        originalPrice: 3100000,
        stock: 18,
        image: knifeUtensilImg,
      },
      {
        id: 'knife-steel-gray',
        label: 'طوسی سربی · ست ۷ پارچه',
        colorName: 'طوسی سربی',
        colorHex: '#71717a',
        optionGroupLabel: 'نوع بسته',
        optionValue: 'ست ۷ پارچه با استند',
        price: 2680000,
        stock: 9,
        image: knifeUtensilImg,
      },
    ],
    specs: [
      { label: 'جنس تیغه‌ها (نمونه)', value: 'استیل ضدزنگ با دستگیره ارگونومیک مات' },
      { label: 'تعداد اقلام', value: '۵ چاقو در سایزهای کاربردی + پایه رومیزی + کفگیر و ملاقه' },
      { label: 'نگهداری', value: 'شست‌وشو و خشک‌کردن دستی پس از استفاده برای دوام لبه برش' },
    ],
    faqs: [
      {
        question: 'آیا استند چاقو به صورت جداگانه قابل شست‌وشو است؟',
        answer: 'در طراحی نمونه، پایه رومیزی با دستمال مرطوب به‌راحتی تمیز می‌شود.',
      },
    ],
  },
  {
    id: 'appliance-espresso-compact',
    title: 'اسپرسوساز و قهوه‌ساز استیل رومیزی با قوری شیشه‌ای (نمونه)',
    englishModel: 'Barista Compact Steel Brewer',
    brandName: 'Kitchen Goods',
    categoryId: 'appliances',
    categoryLabel: 'تجهیزات برقی آشپزخانه',
    image: espressoApplianceImg,
    gallery: [espressoApplianceImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'دستگاه دم‌آوری اسپرسو با بدنه استیل برس‌خورده، نازل بخار و سینی چکه‌گیر قابل جدا شدن.',
    fullDescription:
      'انتخابی جمع‌وجور برای میز صبحانه و پکیج‌های جهیزیه مدرن. پنل دکمه‌های لمسی/فشاری، مخزن آب شفاف پشتی و قوری شیشه‌ای مدرج، استفاده روزانه را بسیار ساده می‌کنند.',
    variants: [
      {
        id: 'espresso-steel-15b',
        label: 'استیل و ذغالی · نسخه خانگی',
        colorName: 'استیل و ذغالی',
        colorHex: '#3f3f46',
        optionGroupLabel: 'مشخصات دستگاه',
        optionValue: 'مخزن ۱.۴ لیتر · قوری شیشه‌ای',
        price: 6900000,
        originalPrice: 7750000,
        stock: 8,
        image: espressoApplianceImg,
      },
      {
        id: 'espresso-black-15b',
        label: 'مشکی مات · نسخه خانگی',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'مشخصات دستگاه',
        optionValue: 'مخزن ۱.۴ لیتر · قوری شیشه‌ای',
        price: 6900000,
        stock: 4,
        image: espressoApplianceImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'ترکیب استیل برس‌خورده و پلیمر مقاوم حرارتی' },
      { label: 'ظرفیت مخزن آب', value: '۱.۴ لیتر قابل جدا شدن' },
      { label: 'لوازم همراه نمونه', value: 'پرتافیلتر، قوری شیشه‌ای و نازل بخار شیر' },
    ],
    faqs: [
      {
        question: 'آیا دستگاه دارای نازل بخار برای فوم شیر است؟',
        answer: 'بله، در سمت چپ بدنه نمونه یک نازل بخار چرخان برای تهیه کاپوچینو و لته تعبیه شده است.',
      },
    ],
  },
  {
    id: 'dowry-complete-package-silver',
    title: 'پکیج منتخب جهیزیه عروس (ست پخت‌وپز + چای‌ساز + غذاخوری نمونه)',
    englishModel: 'Isfahan Dowry Essential Bundle',
    brandName: 'Kitchen Goods',
    categoryId: 'dowry',
    categoryLabel: 'ملزومات جهیزیه',
    image: graniteCookwareImg,
    gallery: [graniteCookwareImg, porcelainDinnerwareImg, steelKettleImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پکیج جهیزیه',
    bestSellerRank: 6,
    shortDescription:
      'بسته ترکیبی هماهنگ از ظروف پخت گرانیتی، سرویس چینی ۲۴ پارچه و چای‌ساز استیل با ست رنگی یکدست.',
    fullDescription:
      'برای زوج‌های جوان و خریداران جهیزیه که می‌خواهند اقلام اصلی آشپزخانه را با هارمونی رنگی ذغالی، استیل و سفید تهیه کنند، این پکیج ترکیبی به‌صورت نمونه در کالای آشپزخانه اصفهان چیدمان شده است.',
    variants: [
      {
        id: 'dowry-pack-charcoal',
        label: 'تم ذغالی و استیل · پکیج کامل ۳ بخشی',
        colorName: 'ذغالی و استیل',
        colorHex: '#27272a',
        optionGroupLabel: 'ترکیب پکیج',
        optionValue: 'سرویس قابلمه + چینی ۲۴ پارچه + چای‌ساز',
        price: 15400000,
        originalPrice: 17100000,
        stock: 5,
        image: graniteCookwareImg,
      },
      {
        id: 'dowry-pack-silver',
        label: 'تم نقره‌ای و سفید · پکیج کامل ۳ بخشی',
        colorName: 'نقره‌ای و سفید',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'ترکیب پکیج',
        optionValue: 'سرویس قابلمه + چینی ۲۴ پارچه + چای‌ساز',
        price: 15400000,
        stock: 3,
        image: porcelainDinnerwareImg,
      },
    ],
    specs: [
      { label: 'محتویات بسته (نمونه)', value: 'سرویس قابلمه ۱۰ پارچه + سرویس چینی ۲۴ پارچه + چای‌ساز استیل' },
      { label: 'مناسب برای', value: 'چیدمان جهیزیه عروس و تجهیز خانه نو' },
      { label: 'هماهنگی ظاهری', value: 'ست رنگ خنثی ذغالی، سفید پلاتینیوم و استیل' },
    ],
    faqs: [
      {
        question: 'آیا اقلام این پکیج به صورت تکی نیز در فروشگاه موجود هستند؟',
        answer: 'بله، هر سه بخش پکیج را می‌توانید به صورت جداگانه در دسته‌بندی مربوطه بررسی کنید.',
      },
    ],
  },
  {
    id: 'cookware-cast-iron-grill',
    title: 'تابه چدنی گریل شیاردار دسته یکپارچه سایز ۲۸ سانتی‌متر (نمونه)',
    englishModel: 'Cast Iron Grill Pan 28cm',
    brandName: 'Kitchen Goods',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: castIronPanSvg,
    gallery: [castIronPanSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'تابه چدنی سنگین با خطوط گریل برجسته برای پخت استیک، مرغ و سبزیجات با حداقل روغن.',
    fullDescription:
      'تابه چدنی شیاردار با ضخامت دیواره بالا، حرارت را به‌صورت یکنواخت حفظ کرده و برای انواع اجاق‌گاز و فر قابل استفاده است.',
    variants: [
      {
        id: 'cast-28-black',
        label: 'مشکی چدنی · سایز ۲۸ سانتی‌متر',
        colorName: 'مشکی چدنی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز دهانه',
        optionValue: '۲۸ سانتی‌متر',
        price: 1850000,
        originalPrice: 2150000,
        stock: 14,
        image: castIronPanSvg,
      },
      {
        id: 'cast-24-black',
        label: 'مشکی چدنی · سایز ۲۴ سانتی‌متر',
        colorName: 'مشکی چدنی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز دهانه',
        optionValue: '۲۴ سانتی‌متر',
        price: 1490000,
        stock: 9,
        image: castIronPanSvg,
      },
    ],
    specs: [
      { label: 'متریال (نمونه)', value: 'چدن سنگین با پوشش لعاب مات مشکی' },
      { label: 'قطر دهانه', value: '۲۴ یا ۲۸ سانتی‌متر' },
      { label: 'شکل کف', value: 'شیاردار جهت ایجاد خط گریل و خروج چربی اضافی' },
    ],
    faqs: [],
  },
  {
    id: 'dinnerware-cutlery-24pc',
    title: 'سرویس قاشق و چنگال ۲۴ پارچه استیل ضدزنگ مدل ساده مات (نمونه)',
    englishModel: 'Stainless Cutlery 24-Piece Set',
    brandName: 'Kitchen Goods',
    categoryId: 'dinnerware',
    categoryLabel: 'غذاخوری و پذیرایی',
    image: cutlerySetSvg,
    gallery: [cutlerySetSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'سرویس قاشق، چنگال، کارد میوه و قاشق چای‌خوری برای ۶ نفر با پرداخت استیل براق و مات.',
    fullDescription:
      'طراحی ارگونومیک دسته و لبه‌های صیقلی قاشق و چنگال ۲۴ پارچه استیل، همراهی ماندگار برای سرویس‌های غذاخوری چینی و آرکوپال است.',
    variants: [
      {
        id: 'cutlery-24-std',
        label: 'استیل نقره‌ای · ۲۴ پارچه (۶ نفره)',
        colorName: 'استیل نقره‌ای',
        colorHex: '#71717a',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۲۴ پارچه · ۶ نفره',
        price: 2350000,
        originalPrice: 2700000,
        stock: 22,
        image: cutlerySetSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'استیل ضدزنگ ۱۸/۱۰' },
      { label: 'تعداد اقلام', value: '۶ قاشق غذاخوری، ۶ چنگال، ۶ کارد، ۶ قاشق چای‌خوری' },
      { label: 'شست‌وشو', value: 'مناسب ماشین ظرفشویی' },
    ],
    faqs: [],
  },
  {
    id: 'tools-glass-jars-6pc',
    title: 'ست بانکه شیشه‌ای حبوبات و ادویه ۶ عددی با درب بامبو (نمونه)',
    englishModel: 'Borosilicate Storage Jars 6-Pack',
    brandName: 'Kitchen Goods',
    categoryId: 'tools',
    categoryLabel: 'ابزار و نظم‌دهنده',
    image: glassJarsSvg,
    gallery: [glassJarsSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'بانکه‌های شیشه‌ای پیرکس در ۳ ارتفاع متنوع با واشر سیلیکونی ضدنفوذ رطوبت برای نظم کابینت.',
    fullDescription:
      'نظم‌دهی شفاف حبوبات، چای، قهوه و ماکارونی داخل کابینت و روی شلف آشپزخانه. درب چوبی واشر‌دار مانع از ورود رطوبت و حفظ تازگی مواد خشک می‌شود.',
    variants: [
      {
        id: 'jars-6pc-retail',
        label: 'شیشه شفاف · ست ۶ عددی (مصرفی)',
        colorName: 'شیشه شفاف و چوب',
        colorHex: '#78716c',
        optionGroupLabel: 'نوع سفارش',
        optionValue: 'ست ۶ عددی (تکی)',
        price: 1290000,
        stock: 25,
        image: glassJarsSvg,
      },
      {
        id: 'jars-24pc-wholesale',
        label: 'شیشه شفاف · کارتن ۲۴ عددی (عمده)',
        colorName: 'شیشه شفاف و چوب',
        colorHex: '#57534e',
        optionGroupLabel: 'نوع سفارش',
        optionValue: 'کارتن ۲۴ عددی (عمده)',
        price: 4680000,
        stock: 10,
        image: glassJarsSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'شیشه بوروسیلیکات شفاف' },
      { label: 'درب', value: 'چوب بامبو همراه با واشر سیلیکونی آب‌بند' },
      { label: 'کاربرد', value: 'نگهداری خشکبار، ادویه، چای و قهوه' },
    ],
    faqs: [],
  },
  {
    id: 'dinnerware-serving-platter-2tier',
    title: 'شیرینی‌خوری و اردوخوری چینی دو طبقه با پایه فلزی (نمونه)',
    englishModel: 'Two-Tier Porcelain Serving Stand',
    brandName: 'Kitchen Goods',
    categoryId: 'dinnerware',
    categoryLabel: 'غذاخوری و پذیرایی',
    image: servingPlatterSvg,
    gallery: [servingPlatterSvg],
    hasVariants: false,
    shortDescription:
      'استند پذیرایی دو طبقه با دیس‌های چینی سفید و میله فلزی مقاوم برای سرو شیرینی، میوه و فینگرفود.',
    fullDescription:
      'یک انتخاب شیک برای میز پذیرایی مهمانی‌ها و چیدمان ظروف پذیرایی جهیزیه که فضای کمتری روی میز اشغال می‌کند و به سادگی مونتاژ و شسته می‌شود.',
    variants: [
      {
        id: 'platter-2tier-std',
        label: 'سفید چینی و پایه استیل',
        colorName: 'سفید و استیل',
        colorHex: '#d4d4d8',
        optionGroupLabel: 'مدل',
        optionValue: '۲ طبقه بازشونده',
        price: 1180000,
        stock: 16,
        image: servingPlatterSvg,
      },
    ],
    specs: [
      { label: 'جنس طبقات (نمونه)', value: 'چینی سفید لعاب‌دار' },
      { label: 'پایه میانی', value: 'میله فلزی آبکاری‌شده با حلقه حمل بالایی' },
      { label: 'قابلیت باز و بسته شدن', value: 'دارد (شست‌وشوی آسان)' },
    ],
    faqs: [],
  },
  {
    id: 'cookware-pressure-cooker-6l',
    title: 'زودپز استیل کلیپسی ظرفیت ۶ لیتر با سوپاپ اطمینان (نمونه)',
    englishModel: 'Clip-Lid Steel Pressure Cooker 6L',
    brandName: 'Kitchen Goods',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: pressureCookerSvg,
    gallery: [pressureCookerSvg],
    hasVariants: false,
    shortDescription:
      'زودپز تک‌دسته و دو دسته با قفل آسان درب، کف چنده لایه و تنظیم فشار دو مرحله‌ای.',
    fullDescription:
      'زودپز ۶ لیتری استیل یکی از کاربردی‌ترین تجهیزات پخت‌وپز در سبد جهیزیه و مصرف خانوادگی است که زمان پخت حبوبات و خورشت‌ها را به شکل محسوسی کاهش می‌دهد.',
    variants: [
      {
        id: 'pressure-6l-std',
        label: 'استیل براق · ظرفیت ۶ لیتر',
        colorName: 'استیل براق',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۶ لیتر',
        price: 4900000,
        originalPrice: 5400000,
        stock: 8,
        image: pressureCookerSvg,
      },
    ],
    specs: [
      { label: 'ظرفیت (نمونه)', value: '۶ لیتر مناسب ۵ تا ۸ نفر' },
      { label: 'جنس بدنه', value: 'استیل ضدزنگ با کفه چندلایه پخش حرارت' },
      { label: 'قفل درب', value: 'کلیپسی آسان‌بازشو با واشر سیلیکونی' },
    ],
    faqs: [],
  },
  {
    id: 'appliances-glass-blender',
    title: 'مخلوط‌کن و خردکن پارچ شیشه‌ای بدنه استیل و مشکی (نمونه)',
    englishModel: 'Glass Jar Kitchen Blender',
    brandName: 'Kitchen Goods',
    categoryId: 'appliances',
    categoryLabel: 'تجهیزات برقی آشپزخانه',
    image: foodProcessorSvg,
    gallery: [foodProcessorSvg],
    hasVariants: false,
    shortDescription:
      'مخلوط‌کن رومیزی با پارچ شیشه‌ای ضخیم، تیغه چندپره استیل و ولوم تنظیم سرعت پالسی.',
    fullDescription:
      'مناسب تهیه اسموتی، سوپ، سس و خردکردن مواد غذایی روزمره با ظاهر یکدست استیل و مشکی برای هماهنگی با سایر لوازم برقی روی کابینت.',
    variants: [
      {
        id: 'blender-steel-std',
        label: 'استیل و مشکی · پارچ ۱.۵ لیتر',
        colorName: 'استیل و مشکی',
        colorHex: '#27272a',
        optionGroupLabel: 'ظرفیت پارچ',
        optionValue: '۱.۵ لیتر شیشه‌ای',
        price: 3250000,
        stock: 11,
        image: foodProcessorSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچ (نمونه)', value: 'شیشه مقاوم مدرج ۱.۵ لیتری' },
      { label: 'جنس تیغه', value: 'استیل ضدزنگ چندپره' },
      { label: 'کنترل سرعت', value: 'ولوم چرخان چندسرعته + حالت پالس' },
    ],
    faqs: [],
  },
  {
    id: 'dowry-full-kitchen-tools-bundle',
    title: 'ست ابزار و نظم‌دهنده جهیزیه (چاقو + بانکه ۶ عددی نمونه)',
    englishModel: 'Kitchen Tools & Organizer Combo',
    brandName: 'Kitchen Goods',
    categoryId: 'dowry',
    categoryLabel: 'ملزومات جهیزیه',
    image: knifeUtensilImg,
    gallery: [knifeUtensilImg, glassJarsSvg],
    hasVariants: false,
    shortDescription:
      'بسته تکمیلی چیدمان کانتر و کابینت شامل ست چاقو با کفگیر و ملاقه به همراه ۶ عدد بانکه شیشه‌ای.',
    fullDescription:
      'یک انتخاب کاربردی برای تکمیل فهرست جهیزیه یا هدیه خانه نو که هم نیازهای برش و آشپزی و هم نظم‌دهی حبوبات و ادویه را پوشش می‌دهد.',
    variants: [
      {
        id: 'dowry-tools-combo',
        label: 'ست ۱۳ پارچه کامل (چاقو + بانکه)',
        colorName: 'مشکی، استیل و شفاف',
        colorHex: '#3f3f46',
        optionGroupLabel: 'ترکیب بسته',
        optionValue: 'ست چاقو ۷ پارچه + ۶ بانکه',
        price: 3750000,
        originalPrice: 4100000,
        stock: 9,
        image: knifeUtensilImg,
      },
    ],
    specs: [
      { label: 'اقلام پکیج (نمونه)', value: 'ست چاقو و کفگیر ملاقه ۷ پارچه + ست ۶ عددی بانکه شیشه‌ای' },
      { label: 'مناسب برای', value: 'جهیزیه عروس و خرید عمده پک‌های هدیه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
