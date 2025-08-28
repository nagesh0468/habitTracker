import "./App.css";
import AuthRoutes from "./routes/AuthRoutes";
import { useAuth } from "./context/AuthContext";
import AppRputes from "./routes/AppRputes";

function App() {
  const { token } = useAuth();
  return token ? <AppRputes /> : <AuthRoutes />;
}

export default App;
