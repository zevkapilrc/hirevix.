"use client";

/*
 * From Uiverse.io by akshat-patel28 - https://uiverse.io/akshat-patel28/quick-baboon-29
 * MIT License, Copyright (c) akshat-patel28 (Akshat Patel)
 *
 * From Uiverse.io by akshat-patel28 - https://uiverse.io/akshat-patel28/fresh-lizard-63
 * MIT License, Copyright (c) akshat-patel28 (Akshat Patel)
 *
 * From Uiverse.io by akshat-patel28 - https://uiverse.io/akshat-patel28/tough-octopus-19
 * MIT License, Copyright (c) akshat-patel28 (Akshat Patel)
 */

import React from "react";
import toast, { useToaster, resolveValue, type Toast } from "react-hot-toast";
import styles from "./UiverseStatusCards.module.css";

export type StatusVariant = "success" | "error" | "warning";

interface StatusAlertCardProps {
  variant: StatusVariant;
  title?: string;
  subText?: string;
  onDismiss?: () => void;
  visible?: boolean;
}

const DEFAULT_TITLES: Record<StatusVariant, string> = {
  success: "Success",
  error: "Error",
  warning: "Warning",
};

export function StatusAlertCard({
  variant,
  title,
  subText,
  onDismiss,
  visible = true,
}: StatusAlertCardProps) {
  const heading = title || DEFAULT_TITLES[variant];

  const waveClass =
    variant === "success"
      ? styles.alertWaveSuccess
      : variant === "error"
      ? styles.alertWaveError
      : styles.alertWaveWarning;

  const iconContainerClass =
    variant === "success"
      ? styles.alertIconContainerSuccess
      : variant === "error"
      ? styles.alertIconContainerError
      : styles.alertIconContainerWarning;

  const iconClass =
    variant === "success"
      ? styles.alertIconSuccess
      : variant === "error"
      ? styles.alertIconError
      : styles.alertIconWarning;

  const titleClass =
    variant === "success"
      ? styles.alertTitleSuccess
      : variant === "error"
      ? styles.alertTitleError
      : styles.alertTitleWarning;

  return (
    <div
      role="status"
      aria-live={variant === "error" ? "assertive" : "polite"}
      data-toast-variant={variant}
      className={styles.alertCard}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-8px)",
      }}
    >
      <svg
        className={`${styles.alertWave} ${waveClass}`}
        viewBox="0 0 1440 320"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M0,256L11.4,240C22.9,224,46,192,69,192C91.4,192,114,224,137,234.7C160,245,183,235,206,213.3C228.6,192,251,160,274,149.3C297.1,139,320,149,343,181.3C365.7,213,389,267,411,282.7C434.3,299,457,277,480,250.7C502.9,224,526,192,549,181.3C571.4,171,594,181,617,208C640,235,663,277,686,256C708.6,235,731,149,754,122.7C777.1,96,800,128,823,165.3C845.7,203,869,245,891,224C914.3,203,937,117,960,112C982.9,107,1006,181,1029,197.3C1051.4,213,1074,171,1097,144C1120,117,1143,107,1166,133.3C1188.6,160,1211,224,1234,218.7C1257.1,213,1280,139,1303,133.3C1325.7,128,1349,192,1371,192C1394.3,192,1417,128,1429,96L1440,64L1440,320L1428.6,320C1417.1,320,1394,320,1371,320C1348.6,320,1326,320,1303,320C1280,320,1257,320,1234,320C1211.4,320,1189,320,1166,320C1142.9,320,1120,320,1097,320C1074.3,320,1051,320,1029,320C1005.7,320,983,320,960,320C937.1,320,914,320,891,320C868.6,320,846,320,823,320C800,320,777,320,754,320C731.4,320,709,320,686,320C662.9,320,640,320,617,320C594.3,320,571,320,549,320C525.7,320,503,320,480,320C457.1,320,434,320,411,320C388.6,320,366,320,343,320C320,320,297,320,274,320C251.4,320,229,320,206,320C182.9,320,160,320,137,320C114.3,320,91,320,69,320C45.7,320,23,320,11,320L0,320Z"
          fillOpacity="1"
        />
      </svg>

      <div className={`${styles.alertIconContainer} ${iconContainerClass}`}>
        {variant === "success" && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            strokeWidth="0"
            fill="currentColor"
            stroke="currentColor"
            className={`${styles.alertIcon} ${iconClass}`}
            aria-hidden="true"
          >
            <path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-111 111-47-47c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l64 64c9.4 9.4 24.6 9.4 33.9 0L369 209z" />
          </svg>
        )}

        {variant === "error" && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            strokeWidth="0"
            fill="currentColor"
            stroke="currentColor"
            className={`${styles.alertIcon} ${iconClass}`}
            aria-hidden="true"
          >
            <path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z" />
          </svg>
        )}

        {variant === "warning" && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 256 256"
            strokeWidth="0"
            fill="currentColor"
            stroke="currentColor"
            className={`${styles.alertIcon} ${iconClass}`}
            aria-hidden="true"
          >
            <path d="M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z" />
          </svg>
        )}
      </div>

      <div className={styles.alertTextContainer}>
        <p className={`${styles.alertTitle} ${titleClass}`}>{heading}</p>
        {subText && <p className={styles.alertSubText}>{subText}</p>}
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className={styles.alertCloseBtn}
          aria-label="Dismiss notification"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 15 15"
            strokeWidth="0"
            fill="none"
            stroke="currentColor"
            className={styles.alertCrossIcon}
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
              clipRule="evenodd"
              fillRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

/**
 * Convenience helpers to trigger styled Success, Error, or Warning notifications from anywhere.
 */
export const notifySuccess = (subText: string, title = "Success") =>
  toast.custom((t) => (
    <StatusAlertCard
      variant="success"
      title={title}
      subText={subText}
      visible={t.visible}
      onDismiss={() => toast.dismiss(t.id)}
    />
  ));

export const notifyError = (subText: string, title = "Error") =>
  toast.custom((t) => (
    <StatusAlertCard
      variant="error"
      title={title}
      subText={subText}
      visible={t.visible}
      onDismiss={() => toast.dismiss(t.id)}
    />
  ));

export const notifyWarning = (subText: string, title = "Warning") =>
  toast.custom((t) => (
    <StatusAlertCard
      variant="warning"
      title={title}
      subText={subText}
      visible={t.visible}
      onDismiss={() => toast.dismiss(t.id)}
    />
  ));

function resolveToastDetails(t: Toast): {
  variant: StatusVariant;
  title: string;
  subText: string;
} {
  const raw = resolveValue(t.message, t);
  const text = typeof raw === "string" ? raw : "";

  if (t.type === "error") {
    return { variant: "error", title: "Error", subText: text || "Something went wrong" };
  }
  if (t.type === "success") {
    return { variant: "success", title: "Success", subText: text || "Everything seems great" };
  }

  // Detect warning intent cleanly when using standard toast()
  const lower = text.toLowerCase();
  if (
    t.icon === "⚠️" ||
    lower.startsWith("warning") ||
    lower.includes("unavailable") ||
    lower.includes("check") ||
    lower.includes("caution")
  ) {
    return {
      variant: "warning",
      title: "Warning",
      subText: text || "We think you should check it",
    };
  }

  return { variant: "success", title: "Notice", subText: text || "Updated successfully" };
}

/**
 * Global unified Toaster mounted once in RootLayout.
 * Renders all react-hot-toast notifications across desktop & mobile using the Uiverse cards.
 */
export function GlobalStatusToaster() {
  const { toasts, handlers } = useToaster({ duration: 4000 });
  const visibleToasts = toasts.filter((t) => t.visible);

  if (visibleToasts.length === 0) {
    return null;
  }

  return (
    <div
      className={styles.toastContainer}
      onMouseEnter={handlers.startPause}
      onMouseLeave={handlers.endPause}
      aria-live="polite"
    >
      {visibleToasts.map((t) => {
        if (t.type === "custom") {
          const customContent = resolveValue(t.message, t);
          return <React.Fragment key={t.id}>{customContent}</React.Fragment>;
        }

        const { variant, title, subText } = resolveToastDetails(t);
        return (
          <StatusAlertCard
            key={t.id}
            variant={variant}
            title={title}
            subText={subText}
            visible={t.visible}
            onDismiss={() => toast.dismiss(t.id)}
          />
        );
      })}
    </div>
  );
}
