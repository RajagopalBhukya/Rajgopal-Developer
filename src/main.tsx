import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./style.css";
export function mount(Page: React.ComponentType) {
const container=document.getElementById("root")!;
if(container.hasChildNodes()) hydrateRoot(container,<App><Page/></App>);
else createRoot(container).render(<App><Page/></App>);
}
