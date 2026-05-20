import { useAuthContext } from "./AuthContext";
import { NavBar } from "./NavBar";
import { useNavigate } from "react-router-dom";
export default function LoginPage() {
    const login = useAuthContext().login
    const navigate = useNavigate()
  return (
  <>
  <NavBar/>
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow text-center w-80">
        <h1 className="text-2xl font-bold mb-6">Welcome</h1>

        <button
          onClick={() => {login()
            navigate("/blog")
          }
          }
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Log In
        </button>
      </div>
    </div>
 </>
  );
}