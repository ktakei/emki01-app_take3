import * as RNLocalize from 'react-native-localize';
import i18n from 'i18n-js';

import en from './en.json';
import ja from './ja.json';

const translations = { en, ja };

const { languageTag } = RNLocalize.findBestAvailableLanguage(
  Object.keys("ja"),
) || { languageTag: 'ja' };

i18n.locale = languageTag;
i18n.fallbacks = true;
i18n.translations = translations;

export default i18n;
