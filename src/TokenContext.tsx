import { createContext, useContext, useState, type JSX } from "react";

export interface TokenContextType {
  accessToken: string;
  setAccessToken: React.Dispatch<React.SetStateAction<string>>;
}

const TokenContext = createContext<TokenContextType | null>(null);

interface TokenProviderProps {
  children: JSX.Element;
}

export const TokenProvider = ({ children }: TokenProviderProps) => {
  const [accessToken, setAccessToken] = useState<string>("");

  return (
    <TokenContext.Provider value={{ accessToken, setAccessToken }}>
      {children}
    </TokenContext.Provider>
  );
};
export const useToken = () => useContext(TokenContext);
