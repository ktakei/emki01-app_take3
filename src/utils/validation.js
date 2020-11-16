import { Alert } from 'react-native';
function isEmail(email) {
  const re = /^[a-z0-9]+(?:[\.\-_][a-z0-9]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
  return re.test(email);
}

function isPassword(password) {
  const re = /^.{6,}$/;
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

const isInvalidPasswordConfirm = (pass, passConfirm, translate) => {
  let error = '';

  if (!required(passConfirm)) {
    error = translate('enterPassConfirm');
  } else if (pass !== passConfirm) {
    error = translate('passwordNotMatch');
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
};

export default Validator;
