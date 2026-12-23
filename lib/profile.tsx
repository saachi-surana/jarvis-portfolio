"use client";

import { createContext, useContext } from "react";
import type { JarvisResponse } from "@/components/chat/responses";
import type { Command } from "./commands";
import type { Project, ProjectCategory } from "./projects";

// Lets the same interface run for someone else (/arhan). Without a provider,
// useProfile() is null and every component shows Saachi's content.
export interface Profile {
  first: string; last: string;
  phoneLines: [string, string];
  wideLines: [string, string];
  cue: { idle: string; label: string };
  footer: string;
  projectsLabel: string; itemLabel: string;
  projects: Project[];
  dials: Record<"neural" | "quantum" | "storage", ProjectCategory>;
  categories: Record<string, string>;
  greeting: string;
  reply: (text: string) => JarvisResponse;
  pings: Record<string, string>;
  chips: { label: string; command: string }[];
  about: { rows: { label: string; value: string; color?: "white" | "cyan" }[]; bio: string };
  commands: () => Command[];
  accent: { trace: string };
}

const ProfileContext = createContext<Profile | null>(null);
export const ProfileProvider = ProfileContext.Provider;
export const useProfile = () => useContext(ProfileContext);
