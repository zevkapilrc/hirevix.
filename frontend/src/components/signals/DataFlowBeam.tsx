"use client";

import React, { useEffect, useState, useRef } from "react";

export interface DataFlowBeamProps {
  orientation?: "horizontal" | "vertical" | "elbow";
  onDark?: boolean;
  length?: number | string;
  className?: string;
  startNode?: boolean;
  endNode?: boolean;
}

export function DataFlowBeam({
  orientation = "horizontal",
  onDark = false,
  length = "100%",
  className = "",
  startNode = true,
  endNode = true,
}: DataFlowBeamProps) {
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const lineColor = onDark ? "#264F82" : "#DDE4EE";
  const nodeStroke = onDark ? "#4C93FF" : "#000000";
  const pulseColor = "#5F4A8B";

  if (orientation === "horizontal") {
    return (
      <div
        ref={containerRef}
        className={`relative flex items-center justify-between w-full h-6 overflow-visible ${className}`}
        aria-hidden="true"
      >
        {/* Start 10px ring node */}
        {startNode && (
          <div
            className="w-2.5 h-2.5 rounded-full border-2 bg-[#FFFFFF] shrink-0 z-10"
            style={{ borderColor: nodeStroke }}
          />
        )}

        {/* SVG Path with traveling 6px azure pulse */}
        <div className="relative flex-1 h-1.5 mx-1 overflow-visible">
          <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
            <line
              x1="0"
              y1="50%"
              x2="100%"
              y2="50%"
              stroke={lineColor}
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            {inView && (
              <circle
                r="3"
                cy="50%"
                fill={pulseColor}
                className="motion-safe:animate-[beamMove_3s_ease-in-out_infinite]"
              >
                <animate
                  attributeName="cx"
                  from="0%"
                  to="100%"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </svg>
        </div>

        {/* End 10px ring node */}
        {endNode && (
          <div
            className="w-2.5 h-2.5 rounded-full border-2 bg-[#FFFFFF] shrink-0 z-10"
            style={{ borderColor: nodeStroke }}
          />
        )}
      </div>
    );
  }

  // Vertical orientation
  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col items-center justify-between h-full w-6 overflow-visible ${className}`}
      aria-hidden="true"
    >
      {startNode && (
        <div
          className="w-2.5 h-2.5 rounded-full border-2 bg-[#FFFFFF] shrink-0 z-10"
          style={{ borderColor: nodeStroke }}
        />
      )}

      <div className="relative flex-1 w-1.5 my-1 overflow-visible">
        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
          <line
            x1="50%"
            y1="0"
            x2="50%"
            y2="100%"
            stroke={lineColor}
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          {inView && (
            <circle
              r="3"
              cx="50%"
              fill={pulseColor}
            >
              <animate
                attributeName="cy"
                from="0%"
                to="100%"
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>
          )}
        </svg>
      </div>

      {endNode && (
        <div
          className="w-2.5 h-2.5 rounded-full border-2 bg-[#FFFFFF] shrink-0 z-10"
          style={{ borderColor: nodeStroke }}
        />
      )}
    </div>
  );
}

