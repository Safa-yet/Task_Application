import { createContext } from "react";
import { authClient } from "../client";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const session = authClient.useSession();

  const data = session?.data;
  const isPending = session?.isPending;
  const error = session?.error;
  const refetch = session?.refetch;

  const user = data?.user || null;
  const sessionInfo = data?.session || null;

  const authInfo = {
    user,
    session: sessionInfo,
    isPending,
    error,
    refetch,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
