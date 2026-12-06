import { createContext, useContext } from "react";

export const CallbackContext = createContext({ openCallback: () => {} });
export const useCallbackModal = () => useContext(CallbackContext);
