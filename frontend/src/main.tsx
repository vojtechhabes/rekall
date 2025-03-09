import "reflect-metadata";
import { createRoot } from "react-dom/client";
import App from "./components/App.tsx";
import "./styles/main.scss";

createRoot(document.getElementById("root")!).render(<App />);
