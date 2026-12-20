"use client";

import { create } from "zustand";
import {
  careerOsClient,
  type CareerOSContext,
} from "@/src/lib/services/careerOsClient";

interface CareerOSStoreState {
  context: CareerOSContext | null;
  authenticated: boolean;
  loading: boolean;
  lastFetchedAt: number;
  refreshContext: (force?: boolean) => Promise<CareerOSContext | null>;
  logActivity: (payload: {
    event_type: string;
    source_page: "career" | "jobs" | "interview" | "learning" | "resume";
    title: string;
    summary?: string;
    entity_type?: string;
    entity_id?: string;
    metadata?: Record<string, unknown>;
  }) => Promise<void>;
}

let inFlightPromise: Promise<CareerOSContext | null> | null = null;

export const useCareerOSStore = create<CareerOSStoreState>((set, get) => ({
  context: null,
  authenticated: false,
  loading: false,
  lastFetchedAt: 0,

  refreshContext: async (force = false) => {
    const now = Date.now();
    const current = get();
    if (!force && current.context && now - current.lastFetchedAt < 8000) {
      return current.context;
    }
    if (inFlightPromise && !force) {
      return inFlightPromise;
    }

    set({ loading: true });
    inFlightPromise = careerOsClient
      .fetchContext()
      .then((res) => {
        set({
          authenticated: res.authenticated,
          context: res.data,
          loading: false,
          lastFetchedAt: Date.now(),
        });
        return res.data;
      })
      .catch(() => {
        set({ loading: false });
        return get().context;
      })
      .finally(() => {
        inFlightPromise = null;
      });

    return inFlightPromise;
  },

  logActivity: async (payload) => {
    const ok = await careerOsClient.recordActivity(payload);
    if (ok) {
      await get().refreshContext(true);
    }
  },
}));
