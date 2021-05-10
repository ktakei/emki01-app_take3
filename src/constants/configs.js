import i18n from '../translations';

const appEnv = 'prod';

const configs = {};
configs.HOST = appEnv === 'prod' ? 'https://admin.syuttenba-kitchencar.com' : 'https://emki.ml';
configs.MAX_DISTANCE_CHECKIN = 200 // meters;

configs.IMAGE_PICKER_OPTIONS = {
  title: i18n.t('pickerImageOptions.title'),
  cancelButtonTitle: i18n.t('pickerImageOptions.cancelButtonTitle'),
  takePhotoButtonTitle: i18n.t('pickerImageOptions.takePhotoButtonTitle'),
  chooseFromLibraryButtonTitle: i18n.t('pickerImageOptions.chooseFromLibraryButtonTitle'),
  storageOptions: {
    skipBackup: true,
    path: 'images',
    privateDirectory: true,
  },
  includeBase64: false,
  quality: 1,
};

configs.TEN_MEGABYTE = 10 * 1024 * 1024;

const optionsPicker = [
  i18n.t('pickerImageOptions.takePhotoButtonTitle'),
  i18n.t('pickerImageOptions.chooseFromLibraryButtonTitle'),
  i18n.t('pickerImageOptions.cancelButtonTitle'),
];

export {appEnv, optionsPicker};
export default configs;
