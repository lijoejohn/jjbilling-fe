import React, {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
} from "react";
import { useLocalStorage } from "usehooks-ts";
import { AppDataType } from "../types";

const appDataStateContext = createContext({
  appDataState: {} as AppDataType,
  setappDataState: {} as Dispatch<SetStateAction<AppDataType>>,
});

const AppDataProvider = ({
  children,
  value = {} as AppDataType,
}: {
  children: React.ReactNode;
  value?: AppDataType;
}) => {
  const [appDataState, setappDataState] = useLocalStorage(
    "AppDataProvider",
    value
  );
  return (
    <appDataStateContext.Provider value={{ appDataState, setappDataState }}>
      {children}
    </appDataStateContext.Provider>
  );
};

const useAppDataState = () => {
  const context = useContext(appDataStateContext);
  return context;
};

export { AppDataProvider, useAppDataState };
