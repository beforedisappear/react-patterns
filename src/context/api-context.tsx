import { createContext } from "react";
import { IAPIService } from "../services/api";

export const APIContext = createContext<IAPIService | null>(null);
