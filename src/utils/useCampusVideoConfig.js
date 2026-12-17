import { useState, useEffect } from "react";
import {
  DEFAULT_VIDEO_CONFIG,
  fetchLatestVideoConfig,
  readStoredVideoConfig,
  VIDEO_CONFIG_EVENT,
} from "./videoConfig";

export function useCampusVideoConfig() {
  const [config, setConfig] = useState(DEFAULT_VIDEO_CONFIG);

  useEffect(() => {
    let active = true;
    setConfig(readStoredVideoConfig());

    fetchLatestVideoConfig().then((latest) => {
      if (active && latest) {
        setConfig(latest);
      }
    });

    const handleUpdate = (e) => {
      if (e && e.detail) {
        setConfig(e.detail);
      }
    };

    window.addEventListener(VIDEO_CONFIG_EVENT, handleUpdate);
    return () => {
      active = false;
      window.removeEventListener(VIDEO_CONFIG_EVENT, handleUpdate);
    };
  }, []);

  return [config, setConfig];
}
