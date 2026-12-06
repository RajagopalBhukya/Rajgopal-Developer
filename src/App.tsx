import { MotionConfig } from "framer-motion";
import {useEffect, type ReactNode} from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import useTextEntrance from "./hooks/useTextEntrance";
export default function App({children}: {children: ReactNode}) {
  useTextEntrance();
  useEffect(() => {
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior: "instant"});
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" />
      <a href="#content" className="skip">
        Skip to content
      </a>
      <Header />
      <main
        id="content"
        className={location.pathname === "/" ? "" : "standalone"}
      >
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  );
}
