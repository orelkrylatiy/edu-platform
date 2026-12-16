import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { registerOfflineShell } from "./features/sync/offline.js";
import "./style.css";
import "./sync.css";
import "./analytics.css";

registerOfflineShell();
createRoot(document.getElementById("root")).render(<App />);
