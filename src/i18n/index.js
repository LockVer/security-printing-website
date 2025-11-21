import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// 导入英文翻译
import enCommon from './locales/en/common.js';
import enHeader from './locales/en/header.js';
import enHero from './locales/en/hero.js';
import enNews from './locales/en/news.js';
import enSolutions from './locales/en/solutions.js';
import enServices from './locales/en/services.js';
import enPartners from './locales/en/partners.js';
import enStandard from './locales/en/standard.js';
import enContact from './locales/en/contact.js';
import enFooter from './locales/en/footer.js';

// 导入中文翻译
import zhCommon from './locales/zh/common.js';
import zhHeader from './locales/zh/header.js';
import zhHero from './locales/zh/hero.js';
import zhNews from './locales/zh/news.js';
import zhSolutions from './locales/zh/solutions.js';
import zhServices from './locales/zh/services.js';
import zhPartners from './locales/zh/partners.js';
import zhStandard from './locales/zh/standard.js';
import zhContact from './locales/zh/contact.js';
import zhFooter from './locales/zh/footer.js';

// 从 localStorage 获取保存的语言，默认为英文
const savedLanguage = localStorage.getItem('language') || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: enCommon,
        header: enHeader,
        hero: enHero,
        news: enNews,
        solutions: enSolutions,
        services: enServices,
        partners: enPartners,
        standard: enStandard,
        contact: enContact,
        footer: enFooter,
      },
      zh: {
        common: zhCommon,
        header: zhHeader,
        hero: zhHero,
        news: zhNews,
        solutions: zhSolutions,
        services: zhServices,
        partners: zhPartners,
        standard: zhStandard,
        contact: zhContact,
        footer: zhFooter,
      }
    },
    lng: savedLanguage, // 使用保存的语言
    fallbackLng: 'en', // 回退语言
    interpolation: {
      escapeValue: false // React 已经处理了 XSS
    },
    // 调试模式（生产环境可以关闭）
    debug: false,
  });

// 监听语言变化并保存到 localStorage
i18n.on('languageChanged', (lng) => {
  localStorage.setItem('language', lng);
});

export default i18n;
