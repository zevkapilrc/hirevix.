/*
From Uiverse.io by nawinasokan - https://uiverse.io/nawinasokan/terrible-cheetah-45
MIT License, Copyright (c) nawinasokan (Nawin)
*/

"use client";

import React, { type CSSProperties } from "react";
import styles from "./FileFetchingLoader.module.css";

export interface FileFetchingLoaderProps {
  /** Optional loading label rendered below the file animation */
  label?: string;
  /** Center across full viewport when used as a route/app loading page */
  fullScreen?: boolean;
  className?: string;
}

const FILE_INDICES = [0, 1, 2, 3, 4, 5] as const;

export function FileFetchingLoader({
  label,
  fullScreen = false,
  className = "",
}: FileFetchingLoaderProps) {
  const loaderTrack = (
    <div
      className={`${styles.loaderCon} ${className}`.trim()}
      role="status"
      aria-label={label || "Loading..."}
    >
      {FILE_INDICES.map((i) => (
        <div
          key={i}
          className={styles.pfile}
          style={{ "--i": i } as CSSProperties}
        />
      ))}
    </div>
  );

  if (!fullScreen) {
    return (
      <div className="w-full flex flex-col items-center justify-center">
        {loaderTrack}
        {label ? (
          <p className="type-tech-label mt-3 text-xs text-[#575163] tracking-wider">
            {label}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center bg-[#FFFFFF] px-4"
      data-testid="global-loading-page"
    >
      <div className="w-full max-w-xl flex flex-col items-center justify-center">
        {loaderTrack}
        {label ? (
          <p className="type-tech-label mt-3 text-xs text-[#575163] tracking-wider">
            {label}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default FileFetchingLoader;
