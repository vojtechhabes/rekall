import "reflect-metadata";
import { createRoot } from "react-dom/client";
import App from "./components/App.tsx";
import "./styles/main.scss";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);

createRoot(document.getElementById("root")!).render(<App />);
