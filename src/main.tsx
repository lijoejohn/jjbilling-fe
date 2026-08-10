import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

import { AppDataProvider } from "./global-state/AppDataContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <AppDataProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </AppDataProvider>
);
