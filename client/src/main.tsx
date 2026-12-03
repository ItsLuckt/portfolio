import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./lib/i18n";
import "./ide/i18n";

createRoot(document.getElementById("root")!).render(<App />);
