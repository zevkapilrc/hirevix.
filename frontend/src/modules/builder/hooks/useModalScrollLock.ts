"use client";

import { RefObject, useEffect, useRef } from "react";

let activeLocks = 0;
let savedHtmlOverflow = "";
let savedHtmlOverscroll = "";
let savedBodyOverflow = "";
let savedBodyOverscroll = "";

function findScrollableAncestor(
  target: HTMLElement | null,
  boundary: HTMLElement
): HTMLElement | null {
  let node: HTMLElement | null = target;
  while (node && node !== boundary) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable =
      overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay";
    if (isScrollable && node.scrollHeight > node.clientHeight + 1) {
      return node;
    }
    node = node.parentElement;
  }
  const bStyle = window.getComputedStyle(boundary);
  if (
    (bStyle.overflowY === "auto" || bStyle.overflowY === "scroll") &&
    boundary.scrollHeight > boundary.clientHeight + 1
  ) {
    return boundary;
  }
  return null;
}

/**
 * Reference-counted scroll lock + Escape dismissal + wheel/touch scroll-chaining
 * guard for studio modals and slide-over drawers so scrolling inside overlays
 * never scrolls the underlying studio canvas or page.
 */
export function useModalScrollLock(
  isOpen: boolean,
  onClose?: () => void,
  overlayRef?: RefObject<HTMLDivElement | null>
) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen || typeof document === "undefined") return;

    const html = document.documentElement;
    const body = document.body;

    if (activeLocks === 0) {
      savedHtmlOverflow = html.style.overflow;
      savedHtmlOverscroll = html.style.overscrollBehavior;
      savedBodyOverflow = body.style.overflow;
      savedBodyOverscroll = body.style.overscrollBehavior;
      html.style.overflow = "hidden";
      html.style.overscrollBehavior = "none";
      body.style.overflow = "hidden";
      body.style.overscrollBehavior = "none";
      body.dataset.studioModalOpen = "true";
    }
    activeLocks += 1;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && onCloseRef.current) {
        onCloseRef.current();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const overlayEl = overlayRef?.current;
    let lastTouchY = 0;

    const handleWheel = (e: WheelEvent) => {
      if (!overlayEl) return;
      const scrollBox = findScrollableAncestor(e.target as HTMLElement | null, overlayEl);
      if (!scrollBox) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const { scrollTop, scrollHeight, clientHeight } = scrollBox;
      const atTop = scrollTop <= 0 && e.deltaY < 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1 && e.deltaY > 0;
      if (atTop || atBottom) {
        e.preventDefault();
      }
      e.stopPropagation();
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        lastTouchY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!overlayEl || e.touches.length === 0) return;
      const deltaY = lastTouchY - e.touches[0].clientY;
      lastTouchY = e.touches[0].clientY;
      const scrollBox = findScrollableAncestor(e.target as HTMLElement | null, overlayEl);
      if (!scrollBox) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const { scrollTop, scrollHeight, clientHeight } = scrollBox;
      const atTop = scrollTop <= 0 && deltaY < 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1 && deltaY > 0;
      if (atTop || atBottom) {
        e.preventDefault();
      }
      e.stopPropagation();
    };

    if (overlayEl) {
      overlayEl.addEventListener("wheel", handleWheel, { passive: false });
      overlayEl.addEventListener("touchstart", handleTouchStart, { passive: true });
      overlayEl.addEventListener("touchmove", handleTouchMove, { passive: false });
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (overlayEl) {
        overlayEl.removeEventListener("wheel", handleWheel);
        overlayEl.removeEventListener("touchstart", handleTouchStart);
        overlayEl.removeEventListener("touchmove", handleTouchMove);
      }
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) {
        html.style.overflow = savedHtmlOverflow;
        html.style.overscrollBehavior = savedHtmlOverscroll;
        body.style.overflow = savedBodyOverflow;
        body.style.overscrollBehavior = savedBodyOverscroll;
        delete body.dataset.studioModalOpen;
      }
    };
  }, [isOpen, overlayRef]);
}
