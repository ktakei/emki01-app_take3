import { Alert } from 'react-native';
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

const required = (text) => {
  return !!(text && text.trim() !== '');
};

const password = (text) => {
  return !!(text && text !== '' && text.length <= 255);
};

const isValidName = (name) => {
  const regex = /^[a-zA-z一-龯ぁ-んァ-ン ]+$/;
  return regex.test(name);
};

const email = (text) => {
  return !!(text && text !== '' && isEmail(text));
};

const phone = (text) => {
  return !!(text && text !== '' && text.length <= 16 && text.length >= 10);
};

const isValue = (text) => {
  return !!(text && text !== '');
};

const maxLength = (text, limit = 255) => {
  return !!(text && text.length <= limit);
};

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
    error = '正しいパスワードの形式で入力してください。'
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
  }

  return error;
};

const isInvalidFrigana = (text) => {
  let error = '';
  if (!required(text)) {
    error = 'フリガナを入力してください。';
  }

  return error;
};


const isInvalidPhone = (text) => {
  let error = '';
  if (!phone(text)) {
    error = '電話番号を入力してください。';
  } else if (!isNumberForPhone(text)) {
    error = '電話番号を正しく入力してください。';
  }

  return error;
};

const isInvalidAddress = (text) => {
  let error = '';
  if (!required(text)) {
    error = '住所を入力してください。';
  }

  return error;
};

const isInvalidMainBusiness = (text) => {
  let error = '';
  if (!isValue(text)) {
    error = 'メインの事業を選択してください。';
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
  }

  return error;
};

const isInvalidRepresentativeName = (text) => {
  let error = '';
  if (!required(text)) {
    error = '代表者名を入力してください。';
  }

  return error;
};

const isInvalidRepresentativeNameFrigana = (text) => {
  let error = '';
  if (!required(text)) {
    error = '代表者名（フリガナ）を入力してください。';
  }

  return error;
};

const isInvalidCurator = (text) => {
  let error = '';
  if (!required(text)) {
    error = '担当者名を入力してください。';
  }

  return error;
};

const isInvalidCuratorFurigana = (text) => {
  let error = '';
  if (!required(text)) {
    error = '担当者名(フリガナ)を入力してください。';
  }

  return error;
};

const isInvalidSelectCompany = (text) => {
  let error = '';
  if (!isValue(text)) {
    error = 'メインの事業を選択してください。';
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
  isInvalidFrigana,
  isInvalidPhone,
  isInvalidAddress,
  isInvalidMainBusiness,
  isInvalidStoreTime,
  isInvalidStoreDesc,
  isInvalidRepresentativeName,
  isInvalidRepresentativeNameFrigana,
  isInvalidCurator,
  isInvalidCuratorFurigana,
  isInvalidSelectCompany,
  
};

export default Validator;
