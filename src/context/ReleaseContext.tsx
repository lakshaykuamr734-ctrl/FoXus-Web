import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  fetchLatestGitHubRelease,
  getInitialReleaseData,
  LiveReleaseData,
} from '../config/release';

const ReleaseContext = createContext<LiveReleaseData | null>(null);

export const ReleaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [release, setRelease] = useState<LiveReleaseData>(() => getInitialReleaseData());

  useEffect(() => {
    const controller = new AbortController();

    fetchLatestGitHubRelease(controller.signal).then((latest) => {
      if (!controller.signal.aborted && latest) {
        setRelease(latest);
      }
    });

    return () => {
      controller.abort();
    };
  }, []);

  return <ReleaseContext.Provider value={release}>{children}</ReleaseContext.Provider>;
};

export function useRelease(): LiveReleaseData {
  const ctx = useContext(ReleaseContext);
  if (!ctx) {
    throw new Error('useRelease must be used within ReleaseProvider');
  }
  return ctx;
}
