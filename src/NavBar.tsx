// import { useNavigate } from "react-router-dom"
import { useAuthContext } from "./AuthContext"
import { useNavigate } from "react-router-dom"
export function NavBar() {
    const navigate = useNavigate()
const loggedIn = useAuthContext().isAuthenticated
const logout  = useAuthContext().logout
    return (

<>
    {loggedIn ? (
    <>
      <p onClick={() => navigate("/admin")}>Admin</p>
      <button onClick={() => logout()}>Log Out</button>
    </>
  ) : (
    <button onClick={() => navigate("/login")}>Log in</button>
  )}
</>
    )
}