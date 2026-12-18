import { createContext } from "react";

/** Opens the shared application pop-up from any button inside ShowDetailLayout. */
export const ApplyModalContext = createContext<() => void>(() => {});
