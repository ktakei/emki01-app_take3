export const ATTACHMENT = {
  ID_FRONT: 'attachment_id_front',
  ID_BACK: 'attachment_id_back',
  ID: 'attachment_id',
  SEAL_CERTIFICATE: 'attachment_seal_certificate',
  REGISTRY: 'attachment_registry',
  VEHICLE: 'attachment_vehicle',
  VEHICLE_EXTRA: 'attachment_vehicle_extra',
  BUSINESS: 'attachment_business',
  FOOD_HYGIENE: 'attachment_food_hygiene',
  INSURANCE: 'attachment_insurance',
  FACE_PHOTO: 'attachment_face_photo',
  CAR_PHOTO: 'attachment_car_photo',
  OTHER_PHOTO: 'attachment_other_photo',
};

function isEmail(email) {
  const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(email);
}

function isPassword(password) {
  const re = /^.{8,}$/;
  return re.test(password);
}

function isNumber(string) {
  const re = /^[0-9]*$/;
  return re.test(string);
}

function isNumberForPhone(string) {
  const re = /^[0-9_\-]*$/;
  return re.test(string);
}

const required = (text) => !!(text && text.trim() !== '');

const password = (text) => !!(text && text !== '' && text.length <= 15 && text.length >= 8);

const isValidName = (name) => {
  const regex = /^[a-zA-z一-龯ぁ-んァ-ン ]+$/;
  return regex.test(name);
};

const email = (text) => !!(text && text !== '' && isEmail(text));

const phone = (text) => !!(text && text !== '' && text.length <= 15 && text.length >= 10);

const isValue = (text) => !!(text && text !== '');

const maxLength = (text, limit = 255) => !!(text && text.length <= limit);

const isInvalidEmailResetPass = (mail) => {
  let error = '';
  if (!required(mail)) {
    error = 'メールアドレスを入力してください。';
  } else if (!email(mail)) {
    error = '正しいメールの形式で入力してください。';
  } else if (!maxLength(mail)) {
    error = '正しいメールの形式で入力してください。';
  }

  return error;
};

const isInvalidEmail = (mail) => {
  let error = '';
  if (!required(mail)) {
    error = 'メールアドレスを入力してください。'
  } else if (!maxLength(mail)) {
    error = '正しいメールの形式で入力してください。'
  }

  return error;
};

const isInvalidPassword = (pass) => {
  let error = '';

  if (!required(pass)) {
    error = 'パスワードを入力してください。'
  } else if (!password(pass)) {
    error = '8文字以上15文字以下で入力してください。'
  } else if (!isPassword(pass)) {
    error = '正しいパスワードの形式で入力してください。'
  }

  return error;
};

const isInvalidPasswordConfirm = (pass, passConfirm) => {
  let error = '';

  if (!required(passConfirm)) {
    error = 'パスワードを入力してください。';
  } else if (pass !== passConfirm) {
    error = 'パスワードが間違っています。';
  }

  return error;
};

const isInvalidName = (text) => {
  let error = '';
  if (!required(text)) {
    error = 'お名前を入力してください。';
  } else if (!maxLength(text)) {
    error = 'お名前が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidCompanyNameName = (text) => {
  let error = '';
  if (!required(text)) {
    error = '会社名を入力してください。';
  } else if (!maxLength(text)) {
    error = '会社名が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidFrigana = (text) => {
  let error = '';
  if (!required(text)) {
    error = 'フリガナを入力してください。';
  } else if (!maxLength(text)) {
    error = 'フリガナが255文字以下で入力してください。';
  }

  return error;
};


const isInvalidPhone = (text) => {
  let error = '';
  if (!required(text)) {
    error = '電話番号は正しくありません。';
  } else if (!phone(text)) {
    error = '電話番号を正しく入力してください。';
  } else if (!isNumberForPhone(text)) {
    error = '電話番号を正しく入力してください。';
  }

  return error;
};

const isInvalidRepresentativePhone = (text) => {
  let error = '';
  if (!required(text)) {
    error = '代表電話番号は正しくありません。';
  } else if (!phone(text)) {
    error = '代表電話番号を正しく入力してください。';
  } else if (!isNumberForPhone(text)) {
    error = '代表電話番号を正しく入力してください。';
  }

  return error;
};

const isInvalidSmartPhone = (text) => {
  let error = '';
  if (!required(text)) {
    error = '担当電話番号（携帯可）を入力してください。';
  } else if (!phone(text)) {
    error = '担当電話番号（携帯可）を正しく入力してください。';
  } else if (!isNumberForPhone(text)) {
    error = '担当電話番号（携帯可）を正しく入力してください。';
  }

  return error;
};

const isInvalidAddress = (text) => {
  let error = '';
  if (!required(text)) {
    error = '住所を入力してください。';
  } else if (!maxLength(text)) {
    error = '住所が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidMainBusiness = (text) => {
  let error = '';
  if (!isValue(text)) {
    error = '現在のご職業を選択してください。';
  }

  return error;
};

const isInvalidStoreTime = (text) => {
  let error = '';
  if (!isValue(text)) {
    error = '出店回を選択してください。';
  }

  return error;
};

const isInvalidStoreDesc = (text) => {
  let error = '';
  if (!required(text)) {
    error = '出店詳細を入力してください。';
  } else if (!maxLength(text)) {
    error = '出店詳細が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidRepresentativeName = (text) => {
  let error = '';
  if (!required(text)) {
    error = '代表者名を入力してください。';
  }else if (!maxLength(text)) {
    error = '代表者名が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidRepresentativeNameFrigana = (text) => {
  let error = '';
  if (!required(text)) {
    error = '代表者名（フリガナ）を入力してください。';
  } else if (!maxLength(text)) {
    error = '代表者名（フリガナ）が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidCurator = (text) => {
  let error = '';
  if (!required(text)) {
    error = '担当者名を入力してください。';
  } else if (!maxLength(text)) {
    error = '担当者名が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidCuratorFurigana = (text) => {
  let error = '';
  if (!required(text)) {
    error = '担当者名（フリガナ）を入力してください。';
  } else if (!maxLength(text)) {
    error = '担当者名（フリガナ）が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidSelectCompany = (text) => {
  let error = '';
  if (!isValue(text)) {
    error = 'メイン事業を選択してください。';
  }

  return error;
};

const isInvalidOther = (text) => {
  let error = '';
  if (!required(text)) {
    error = 'その他の記入欄を入力してください。';
  } else if (!maxLength(text)) {
    error = 'その他の記入欄が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidPrProduct = (text) => {
  let error = '';
  if (text && text.length > 255) {
    error = '販売商品が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidPrProductName = (text) => {
  let error = '';
  if (!maxLength(text)) {
    error = '主な販売品目が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidTotalSales = (text) => {
  let error = '';
  if (!required(text)) {
    error = '総売上を入力してください。';
  }

  return error;
};
const maxLengthZipCode = (text, limit = 10) => !!(text && text.length <= limit);
const isInvalidZipCode = text => {
  let error = '';
  if (!required(text)) {
    error = '郵便番号を入力してください。';
  } else if (!maxLengthZipCode(text)) {
    error = '郵便番号を正しく入力してください。';
  }

  return error;
};

const isInvalidProvince = text => {
  let error = '';
  if (!required(text)) {
    error = '都道府県を選択してください。';
  }
  return error;
};

const isInvalidDistrict = text => {
  let error = '';
  if (!required(text)) {
    error = '都市区を入力してください。';
  } else if (!maxLength(text)) {
    error = '都市区が255文字以下で入力してください。';
  }

  return error;
};

const isInvalidImagesAddress = images => {
  let error = '';
  if (Object.keys(images).length === 0) {
    error = '営業許可証 を選択してください。';
  }

  return error;
};

const isInvalidImageEdit = (images, typeUser, attachmentVehicle) => {
  const errors = {
    // attachment_vehicle: '車検証 を選択してください。',
    attachment_food_hygiene: '食品衛生責任者 を選択してください。',
    attachment_face_photo: 'オーナー様・販売者様の顔写真 を選択してください。',
    attachment_car_photo: '車の写真（キッチンカー写真） を選択してください。',
    attachment_id: '他の書類（保険証など） を選択してください。',
    attachment_id_front: '身分証明書（表） を選択してください。',
    attachment_id_back: '身分証明書（裏） を選択してください。',
    attachment_seal_certificate: '印鑑証明証を選択してください。',
    attachment_registry: '登記簿 を選択してください。',
    attachment_insurance: 'PL保険を選択してください。'
  };
  let count = {
    [ATTACHMENT.VEHICLE]: 0,
    [ATTACHMENT.FOOD_HYGIENE]: 0,
    [ATTACHMENT.FACE_PHOTO]: 0,
    [ATTACHMENT.CAR_PHOTO]: 0,
  };
  if (typeUser === 0) {
    count = {
      ...count,
      [ATTACHMENT.ID]: 0,
      [ATTACHMENT.ID_FRONT]: 0,
      [ATTACHMENT.ID_BACK]: 0,
    };
    delete errors.attachment_seal_certificate;
    delete errors.attachment_registry;
  } else {
    count = {
      ...count,
      [ATTACHMENT.SEAL_CERTIFICATE]: 0,
      [ATTACHMENT.REGISTRY]: 0,
    };
    delete errors.attachment_id;
    delete errors.attachment_id_front;
    delete errors.attachment_id_back;
  }

  if (Object.keys(images).length !== 0) {
    Object.entries(images).forEach(([tag, image]) => {
      if (Object.values(image).length > 0) {
        count[tag] += 1;
      }
    });

    Object.keys(count).forEach(key => {
      if (count[key] !== 0) {
        delete errors[key];
      }
    });
  }

  let errorVehicle = [];
  let isErrorVehicle = false;

  attachmentVehicle.forEach((item, index) => {
    let errorVehicleCurrent = [];
    if (index === 0 || !(index === attachmentVehicle.length - 1 && !item.image && !item.license_plate && !item.image_extra && !item.license_plate_extra)) {
      if (!item.image) {
        errorVehicleCurrent.image = '本体車両車検証を選択してください。';
        isErrorVehicle = true;
      }
      if (!item.license_plate) {
        errorVehicleCurrent.license_plate = '本体車両ナンバーを入力してください。';
        isErrorVehicle = true;
      }
      if (!item.image_extra && item.license_plate_extra) {
        errorVehicleCurrent.image_extra = '牽引車両車検証を選択してください。';
        isErrorVehicle = true;
      }
      if (item.image_extra && !item.license_plate_extra) {
        errorVehicleCurrent.license_plate_extra = '牽引車両ナンバーを入力してください。';
        isErrorVehicle = true;
      }
    }
    errorVehicle.push(errorVehicleCurrent);
  });
  if (isErrorVehicle) {
    errors['attachment_vehicle'] = errorVehicle;
  }
  return errors;
};

const isInvalidCurrentPassword = pass => {
  let error = '';

  if (!required(pass)) {
    error = '現在のパスワードを入力してください。';
  } else if (!password(pass)) {
    error = '8文字以上15文字以下で入力してください。';
  }

  return error;
};

const isInvalidNewPassword = pass => {
  let error = '';

  if (!required(pass)) {
    error = 'パスワードを入力してください。';
  } else if (!password(pass)) {
    error = '正しいパスワードの形式で入力してください。';
  }

  return error;
};

const isInvalidNewPasswordConfirmation = (pass, passConfirm) => {
  let error = '';

  if (!required(passConfirm)) {
    error = 'パスワードを入力してください。';
  } else if (pass !== passConfirm) {
    error = 'パスワードが一致しません。';
  }

  return error;
};

const Validator = {
  isInvalidImageEdit,
  isInvalidZipCode,
  isInvalidProvince,
  isInvalidDistrict,
  isInvalidImagesAddress,
  required,
  password,
  email,
  isValidName,
  phone,
  maxLength,
  isInvalidEmail,
  isInvalidPassword,
  isInvalidPasswordConfirm,
  isNumber,
  isNumberForPhone,
  isInvalidEmailResetPass,
  isInvalidName,
  isInvalidCompanyNameName,
  isInvalidFrigana,
  isInvalidPhone,
  isInvalidSmartPhone,
  isInvalidRepresentativePhone,
  isInvalidAddress,
  isInvalidMainBusiness,
  isInvalidStoreTime,
  isInvalidStoreDesc,
  isInvalidRepresentativeName,
  isInvalidRepresentativeNameFrigana,
  isInvalidCurator,
  isInvalidCuratorFurigana,
  isInvalidSelectCompany,
  isInvalidOther,
  isInvalidPrProduct,
  isInvalidPrProductName,
  isInvalidTotalSales,
  isInvalidCurrentPassword,
  isInvalidNewPassword,
  isInvalidNewPasswordConfirmation,
};

export default Validator;
