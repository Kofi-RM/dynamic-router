import { useState } from "react";
import { AuthContext } from "./AuthContext";


export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
})  {

const [isAuthenticated, setIsAuthenticated] = useState(false)
const login = () => {
setIsAuthenticated(true)
console.log("in")
}

const logout = () => {
  setIsAuthenticated(false)
  console.log("off")
}

return (
    <AuthContext.Provider value = {{isAuthenticated, login, logout}}>
        {children}
    </AuthContext.Provider>
)

}