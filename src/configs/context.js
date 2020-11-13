import React, {useContext, useReducer} from "react";
import { authReducer, initAuth, initialAuthState } from "../reducers/AuthReducer";

const AuthContext = React.createContext([]);

/*
 * HOC Provider component for AuthContext
 */

export const AuthProvider = ({ children }) => {
  const contextValue = useReducer(authReducer, initialAuthState, initAuth);
  const user = 'Fake';
  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const AuthConsumer = AuthContext.Consumer;

export const useAuthContext = () => useContext(AuthContext);

