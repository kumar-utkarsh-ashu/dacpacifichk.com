"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type DesignVersion = "v1" | "v2";

interface DesignContextValue {
  design: DesignVersion;
  setDesign: (version: DesignVersion) => void;
  isV2: boolean;
}

const DesignContext = createContext<DesignContextValue>({
  design: "v1",
  setDesign: () => {},
  isV2: false,
});

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const [design, setDesignState] = useState<DesignVersion>("v1");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlDesign = params.get("design");
    const saved = window.localStorage.getItem("dac_design_version");
    const initial: DesignVersion =
      urlDesign === "v2" || urlDesign === "v1"
        ? urlDesign
        : saved === "v2"
          ? "v2"
          : "v1";
    setDesignState(initial);
    document.documentElement.setAttribute("data-design", initial);
  }, []);

  const setDesign = (version: DesignVersion) => {
    setDesignState(version);
    document.documentElement.setAttribute("data-design", version);
    window.localStorage.setItem("dac_design_version", version);
    const url = new URL(window.location.href);
    url.searchParams.set("design", version);
    window.history.replaceState({}, "", url.toString());
  };

  return (
    <DesignContext.Provider value={{ design, setDesign, isV2: design === "v2" }}>
      {children}
    </DesignContext.Provider>
  );
}

export function useDesign() {
  return useContext(DesignContext);
}
