import { useCallback, useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import PageBackground from "./components/PageBackground";
import { usePortfolio } from "./hooks/usePortfolio";
import { useTheme } from "./hooks/useTheme";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useScrollReveal } from "./hooks/useScrollReveal";

export default function App() {
  const { profile, experience, skills, projects, contact, loading, error } =
    usePortfolio();
  const { isDark, toggle: toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const [scrollWidth, setScrollWidth] = useState("0%");
  const [showBackTop, setShowBackTop] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });

  const showToast = useCallback((message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2200);
  }, []);

  useScrollReveal([loading, profile]);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollWidth(
        docHeight > 0 ? `${((scrollTop / docHeight) * 100).toFixed(2)}%` : "0%"
      );
      setShowBackTop(scrollTop >= 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timeline = document.querySelector(".timeline");
    if (!timeline || !("IntersectionObserver" in window)) {
      timeline?.classList.add("is-drawn");
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          timeline.classList.add("is-drawn");
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(timeline);
    return () => obs.disconnect();
  }, [loading, experience]);

  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

    const cursorGlow = document.querySelector(".cursor-glow");
    const pageBg = document.querySelector(".page-bg");

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (cursorGlow) {
        cursorGlow.style.transform = `translate(${x - 180}px, ${y - 180}px)`;
      }
      if (pageBg) {
        const px = (x - window.innerWidth / 2) * 0.018;
        const py = (y - window.innerHeight / 2) * 0.018;
        pageBg.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
      }
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    return () => document.removeEventListener("mousemove", onMove);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const cards = document.querySelectorAll(".tilt-card");
    const handlers = [];

    cards.forEach((card) => {
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", `${(y * -8).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${(x * 8).toFixed(2)}deg`);
      };
      const onLeave = () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      handlers.push({ card, onMove, onLeave });
    });

    return () => {
      handlers.forEach(({ card, onMove, onLeave }) => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [reducedMotion, loading, profile, skills, projects]);

  if (loading) {
    return (
      <div className="app-loading">
        <p>กำลังโหลดข้อมูล...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-loading app-error">
        <h1>ไม่สามารถเชื่อมต่อ API ได้</h1>
        <p>{error}</p>
        <p>
          ตรวจสอบว่า MongoDB และ Backend ทำงานอยู่ แล้วรัน{" "}
          <code>npm run seed</code> ในโฟลเดอร์ backend
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span className="scroll-progress-bar" style={{ width: scrollWidth }} />
      </div>

      <div className="cursor-glow" aria-hidden="true" />

      <PageBackground reducedMotion={reducedMotion} />

      <a className="skip-link" href="#main">
        ข้ามไปเนื้อหาหลัก
      </a>

      <Header isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="main">
        <Hero profile={profile} reducedMotion={reducedMotion} />
        <Experience items={experience} />
        <Skills items={skills} />
        <Projects items={projects} />
      </main>

      <Footer contact={contact} onToast={showToast} />

      <div
        className={`toast${toast.show ? " is-showing" : ""}`}
        role="status"
        aria-live="polite"
        hidden={!toast.show}
      >
        {toast.message}
      </div>

      <button
        className="back-top"
        type="button"
        aria-label="กลับขึ้นด้านบน"
        hidden={!showBackTop}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}
