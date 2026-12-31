import type { i18n } from 'i18next';
import en from './en.json';
import ru from './ru.json';
import zhCN from './zh-CN.json';
import zhTW from './zh-TW.json';

export function registerCpaPcTranslations(instance: i18n) {
  for (const [language, messages] of Object.entries({ en, ru, 'zh-CN': zhCN, 'zh-TW': zhTW })) {
    instance.addResourceBundle(language, 'translation', messages, true, false);
  }
}
