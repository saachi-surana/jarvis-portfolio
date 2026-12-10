import { create } from "zustand";
import type { ProjectCategory } from "./projects";

export type ReactorMode = "online" | "red-alert" | "stealth" | "overdrive";

interface JarvisStore {
  reactorMode: ReactorMode;
  setReactorMode: (m: ReactorMode) => void;

  pingProjectId: string | null;
  pingProject: (id: string | null) => void;

  highlightSection: string | null;
  setHighlightSection: (s: string | null) => void;

  pendingMessage: string | null;
  queueMessage: (text: string) => void;
  clearMessage: () => void;

  showAbout: boolean;
  setShowAbout: (v: boolean) => void;

  requestedProject: string | null;          // id; ProjectsPanel opens its overlay
  openProject: (id: string | null) => void;

  projectFilter: ProjectCategory | null;
  toggleProjectFilter: (c: ProjectCategory) => void;
}

export const useJarvisStore = create<JarvisStore>((set) => ({
  reactorMode: "online",
  setReactorMode: (m) => set({ reactorMode: m }),

  pingProjectId: null,
  pingProject: (id) => set({ pingProjectId: id }),

  highlightSection: null,
  setHighlightSection: (s) => set({ highlightSection: s }),

  pendingMessage: null,
  queueMessage: (text) => set({ pendingMessage: text }),
  clearMessage: () => set({ pendingMessage: null }),

  showAbout: false,
  setShowAbout: (v) => set({ showAbout: v }),

  requestedProject: null,
  openProject: (id) => set({ requestedProject: id }),

  projectFilter: null,
  toggleProjectFilter: (c) => set((st) => ({ projectFilter: st.projectFilter === c ? null : c })),
}));
