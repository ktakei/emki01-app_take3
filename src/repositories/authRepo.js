import LoginRequest from './remote/request/auth/LoginRequest';
import ResetPassword from './remote/request/auth/ResetPassword';
import UploadImage from './remote/request/auth/UploadImage';
// import RegisterRequest from './remote/request/auth/RegisterRequest';
// import ForgotPasswordRequest from './remote/request/auth/ResetPasswordRequest';
// import VerifyCodeRequest from './remote/request/auth/VerifyCodeRequest';
// import ChangePasswordWithMailRequest from './remote/request/auth/ChangePasswordWithMailRequest';

const authService = require('./remote/service/authService');

export function login(loginRequest: LoginRequest) {
  return authService.login(loginRequest);
}

export function resetPassword(resetPassword: ResetPassword) {
  return authService.resetPassword(resetPassword);
}

export function uploadImage(UploadImage: UploadImage) {
  return authService.uploadImage(UploadImage);
}
