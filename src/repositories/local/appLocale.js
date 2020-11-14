import AsyncStorage from '@react-native-community/async-storage';

const KEY_LOCALE = 'locale';

export async function getLocale() {
  const session = await AsyncStorage.getItem(KEY_LOCALE);
  return session || '';
}

export function setLocale(locale) {
  return AsyncStorage.setItem(KEY_LOCALE, locale);
}

export function clearLocaleSetting() {
  return AsyncStorage.removeItem(KEY_LOCALE);
}
