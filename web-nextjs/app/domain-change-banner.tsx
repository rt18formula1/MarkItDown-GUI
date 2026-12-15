"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "domain-change-banner-dismissed:markitdown.meteora-cs.com";

export default function DomainChangeBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "1") {
        setVisible(false);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div
      role="status"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        padding: "10px 16px",
        backgroundColor: "#111827",
        color: "#ffffff",
        fontSize: "14px",
        lineHeight: 1.5,
        textAlign: "center",
      }}
    >
      <span>markitdown-gui.vercel.appからmarkitdown.meteora-cs.comに変更されました</span>
      <button
        type="button"
        aria-label="閉じる"
        onClick={() => {
          try {
            window.localStorage.setItem(STORAGE_KEY, "1");
          } catch {
            setVisible(true);
          }
          setVisible(false);
        }}
        style={{
          flexShrink: 0,
          border: "none",
          background: "transparent",
          color: "inherit",
          cursor: "pointer",
          fontSize: "18px",
          lineHeight: 1,
          padding: "2px 6px",
        }}
      >
        ×
      </button>
    </div>
  );
}
