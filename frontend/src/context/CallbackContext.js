import { createContext, useContext } from "react";

export const CallbackContext = createContext({ openCallback: () => {}, openJobs: () => {} });
export const useCallbackModal = () => useContext(CallbackContext);
