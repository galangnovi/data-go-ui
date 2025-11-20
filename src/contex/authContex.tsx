import { createContext} from "react";
import type { PhoneTypes } from "../components/home/walletBar";

export type User = {
    id: string | null,
    name: string | null,
    email: string | null,
    passord: string | null,
    balance: string | null,
    role: string | null
};

export type AuthContextType = {
    logout: () => void;
    user: User | null
    phone: PhoneTypes[]
    setPhone:(value: PhoneTypes[] | ((prev: PhoneTypes[]) => PhoneTypes[]))=>void
    setUser: (user: User) => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);
