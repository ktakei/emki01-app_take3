function isEmail(email) {
  const re = /^[a-z0-9]+(?:[\.\-_][a-z0-9]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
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
    error = '電話番号を入力してください。';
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
    error = '代表電話番号を入力してください。';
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
  if (!maxLength(text)) {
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

const Validator = {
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
};

export default Validator;
