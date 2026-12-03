
import { useEffect, useRef } from "react";
import "./CursorBuddy.css";

export default function CursorBuddy() {
  const buddyRef = useRef(null);

  useEffect(() => {
    const handlePointerMove = (event) => {
      const buddy = buddyRef.current;
      if (!buddy) return;

      const rect = buddy.getBoundingClientRect();

      const headX = rect.left + rect.width / 2;
      const headY = rect.top + 37;

      const dx = event.clientX - headX;
      const dy = event.clientY - headY;

      const lookX = Math.max(-1, Math.min(1, dx / 150));
      const lookY = Math.max(-1, Math.min(1, dy / 150));

      buddy.style.setProperty("--look-x", lookX);
      buddy.style.setProperty("--look-y", lookY);
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div className="techbot" ref={buddyRef} aria-label="TechBot assistant">
      <div className="techbot-greeting">
        Hi! I'm TechBot 👋
      </div>

      <div className="techbot-antenna">
        <span />
      </div>

      <div className="techbot-head">
        <div className="techbot-ear left" />
        <div className="techbot-face">
          <div className="techbot-eyes">
            <span />
            <span />
          </div>
          <div className="techbot-mouth" />
        </div>
        <div className="techbot-ear right" />
      </div>

      <div className="techbot-neck" />

      <div className="techbot-body">
        <span>TM</span>
      </div>
    </div>
  );
}
