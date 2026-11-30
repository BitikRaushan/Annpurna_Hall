import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/client";
import { DEFAULT_BUSINESS_SETTINGS } from "../data/defaults";

const SettingsContext = createContext({
  settings: DEFAULT_BUSINESS_SETTINGS,
  refreshSettings: async () => {}
});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_BUSINESS_SETTINGS);

  const refreshSettings = async () => {
    try {
      const response = await api.get("/settings");
      if (response.data) {
        setSettings((prev) => ({ ...prev, ...response.data }));
      }
    } catch {
      // Keep default fallback settings when backend is offline or starting up
    }
  };

  useEffect(() => {
    refreshSettings();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, refreshSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
