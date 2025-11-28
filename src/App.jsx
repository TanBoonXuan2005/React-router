import { AuthContext } from '../AuthContext'; 
import { RouterProvider } from "react-router-dom";
import useLocalStorage from "use-local-storage";
import router from "./routes";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [token, setToken] = useLocalStorage("token", null);

  return (
    <AuthContext.Provider value={{ token, setToken }}>
       <RouterProvider router={router} />
    </AuthContext.Provider>
  );
}