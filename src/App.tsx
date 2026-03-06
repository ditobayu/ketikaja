import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./app/routes";
import { useKeycloakInit } from "./features/auth/hooks/useKeycloak";
import { AuthInitializer } from "./features/auth/components/AuthInitializer";
// import { useKeycloakInit } from '@/features/auth'

function App() {
  useKeycloakInit();
  return (
    // <Provider store={store}>
    <BrowserRouter>
      <AuthInitializer />
      <AppRoutes />
    </BrowserRouter>
    // </Provider>
  );
}

export default App;
