export const loginAction = (payload) => ({
  type: 'login',
  payload,
});

export const logoutAction = () => ({
  type: 'logout',
});

export const setLoginStatus = (name, password) => {
  console.log(name, password);
  return {
    type: "LOGIN",
    payload: {
      username: "foo",
      password: "bar"
    }
  };
};