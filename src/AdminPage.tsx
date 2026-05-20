import { NavBar } from "./NavBar"
import { useAuthContext } from "./AuthContext"
import { useNavigate } from "react-router-dom"

export function AdminPage() {
const navigate = useNavigate()



    if (!useAuthContext().isAuthenticated) navigate("/login")
    return (
         <>
        <NavBar/>
        <h2>Admin Dashboard</h2>
        </>
    )
}