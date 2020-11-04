import * as RNLocalize from 'react-native-localize';
import Strings from 'i18n-js';

import en from './en';
import ja from './ja';

const translations = { en, ja };

const { languageTag } = RNLocalize.findBestAvailableLanguage(
  Object.keys("ja"),
) || { languageTag: 'ja' };

Strings.locale = languageTag;
Strings.fallbacks = true;
Strings.translations = translations;

export default Strings;
