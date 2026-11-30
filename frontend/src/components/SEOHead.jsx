import { useEffect } from "react";
import { useSettings } from "../context/SettingsContext";

export default function SEOHead({ title, description, path = "/" }) {
  const { settings } = useSettings();

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${settings.business_name} (${settings.business_name_hindi})`
      : `${settings.business_name} (${settings.business_name_hindi}) | Banquet & Marriage Hall in Bihar`;

    document.title = fullTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute("content", description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", fullTitle);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) {
      ogDesc.setAttribute("content", description);
    }
  }, [title, description, path, settings]);

  return null;
}
