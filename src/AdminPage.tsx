import { NavBar } from "./NavBar";
import { useAuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export function AdminPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthContext();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  return (
    <>
      <NavBar />
      <h2>Admin Dashboard</h2>
    </>
  );
}