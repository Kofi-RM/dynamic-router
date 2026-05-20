import { useContext, createContext } from "react"

type AuthContextType = {
isAuthenticated: boolean,
login(): void,
logout(): void
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function useAuthContext()  {
const ctx = useContext(AuthContext)

if(!ctx) throw new Error("Error")

    return ctx
}
