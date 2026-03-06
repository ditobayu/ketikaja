import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./app/routes";
// ...existing code...

function App() {
  // ...existing code...
  return (
    // <Provider store={store}>
    <BrowserRouter>
      {/* ...existing code... */}
      <AppRoutes />
    </BrowserRouter>
    // </Provider>
  );
}

export default App;
