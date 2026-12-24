import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Accessibility } from "accessibility";
import { Nav } from "./components/Nav";
import { About, Bath, Decor, Hero, Kitchen, Process, Reviews, Services } from "./components/Sections";
import { Booking } from "./components/Booking";
import { Closing } from "./components/Closing";
import { TabBar } from "./components/TabBar";
import { installSmoothScroll } from "./smoothScroll";

// The design kit (public/kit) reads the page once it is in the DOM, so its scripts load after the first render.
const KIT_SCRIPTS = ["/kit/system.js", "/kit/motion/motion.js", "/kit/layout/layout.js"];
let kitLoaded = false;

const loadKit = () => {
  if (kitLoaded) return;
  kitLoaded = true;
  for (const src of KIT_SCRIPTS) {
    const s = document.createElement("script");
    s.type = "module";
    s.src = src;
    document.body.appendChild(s);
  }
};

const accessibilityOptions = {
  labels: {
    resetTitle: "איפוס הגדרות",
    closeTitle: "סגירת תפריט הנגישות",
    menuTitle: "תפריט נגישות",
    increaseText: "הגדלת טקסט",
    decreaseText: "הקטנת טקסט",
    increaseTextSpacing: "הגדלת ריווח בין אותיות",
    decreaseTextSpacing: "הקטנת ריווח בין אותיות",
    invertColors: "היפוך צבעים",
    grayHues: "גווני אפור",
    bigCursor: "סמן עכבר גדול",
    readingGuide: "מדריך קריאה",
    underlineLinks: "הדגשת קישורים",
    textToSpeech: "המרת טקסט לדיבור",
    speechToText: "המרת דיבור לטקסט",
    disableAnimations: "ביטול אנימציות",
    increaseLineHeight: "הגדלת ריווח בין שורות",
    decreaseLineHeight: "הקטנת ריווח בין שורות",
    hotkeyPrefix: "קיצור מקשים",
  },
  // the reading guide (a bar that follows the pointer) in the site's green, not the library's lime on black
  guide: { cBorder: "#2e5b44", cBackground: "rgba(46, 91, 68, 0.12)", height: "34px" },
  textToSpeechLang: "he-IL",
  speechToTextLang: "he-IL",
  textPixelMode: true,
  textSizeFactor: 4,
  session: { persistent: true },
};

let a11yLoaded = false;

export const App = () => {
  useEffect(() => {
    loadKit();
    installSmoothScroll();
    if (!a11yLoaded) {
      a11yLoaded = true;
      new Accessibility(accessibilityOptions);
    }
  }, []);

  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Services />
        <Kitchen />
        <Bath />
        <Decor />
        <About />
        <Process />
        <Reviews />
        <Booking />
      </main>
      <Closing />
      <TabBar />
      <Analytics />
      <SpeedInsights />
    </>
  );
};
