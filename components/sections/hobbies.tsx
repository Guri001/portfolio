"use client";

import { motion } from "framer-motion";
import { hobbies, sectionCopy, type HobbyIcon } from "@/lib/content";
import {
  Guitar,
  Headphones,
  Music,
  BookOpen,
  Utensils,
  Feather,
  Camera,
  Coffee,
  Dumbbell,
  Gamepad2,
  Plane,
  PenTool,
  MapPin,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import { SpotifyIcon, InstagramIcon, GithubIcon } from "@/components/icons";

/** Icons selectable from any `icon` field under `hobbies` in lib/content.ts. */
const hobbyIcons = {
  sketch: PenTool,
  travel: Plane,
  music: Music,
  guitar: Guitar,
  audio: Headphones,
  feather: Feather,
  book: BookOpen,
  utensils: Utensils,
  camera: Camera,
  coffee: Coffee,
  fitness: Dumbbell,
  gaming: Gamepad2,
} satisfies Record<HobbyIcon, LucideIcon>;

const extraColors = [
  "bg-amber-500/10 text-amber-500",
  "bg-violet-500/10 text-violet-500",
  "bg-orange-500/10 text-orange-500",
];

/** Pick a recognisable icon for a link based on where it points. */
function iconForLink(url: string) {
  if (url.includes("instagram.com")) return InstagramIcon;
  if (url.includes("spotify.com")) return SpotifyIcon;
  if (url.includes("github.com")) return GithubIcon;
  return ExternalLink;
}

// Resolved at module scope - the content is static, and creating components
// during render would reset them on every pass.
const PrimaryIcon = hobbyIcons[hobbies.primary.icon] ?? Feather;
const SecondaryIcon = hobbyIcons[hobbies.secondary.icon] ?? Feather;
const PrimaryLinkIcon = iconForLink(hobbies.primary.link);
const SecondaryLinkIcon = iconForLink(hobbies.secondary.link);

export function HobbiesSection() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {sectionCopy.hobbies.heading}
        </h2>
        <p className="mt-2 text-muted-foreground">
          {sectionCopy.hobbies.intro}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Primary interest */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:border-rose-500/30 sm:p-8"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-rose-500/10 blur-3xl transition-all group-hover:bg-rose-500/20" />
          <div className="relative z-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">
              <PrimaryIcon className="h-7 w-7" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-card-foreground">
              {hobbies.primary.title}
            </h3>
            <p className="mt-3 text-muted-foreground">
              {hobbies.primary.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {hobbies.primary.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-background px-3 py-1 text-sm font-medium text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            {hobbies.primary.link && (
              <a
                href={hobbies.primary.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition-transform hover:-translate-y-0.5"
              >
                <PrimaryLinkIcon className="h-4 w-4" />
                {hobbies.primary.linkLabel}
              </a>
            )}
          </div>
        </motion.div>

        {/* Secondary interest */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:border-sky-500/30 sm:p-8"
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl transition-all group-hover:bg-sky-500/20" />
          <div className="relative z-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-500">
              <SecondaryIcon className="h-7 w-7" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-card-foreground">
              {hobbies.secondary.title}
            </h3>
            <p className="mt-3 text-muted-foreground">
              {hobbies.secondary.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {hobbies.secondary.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-background px-3 py-1 text-sm font-medium text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {hobbies.secondary.panel && (
              <div className="mt-6 rounded-2xl border border-border bg-background p-5">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-accent" />
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {hobbies.secondary.panel.label}
                  </span>
                </div>
                {/* A route that keeps drawing itself. */}
                <div className="relative mt-5 h-6">
                  <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-border" />
                  <motion.div
                    className="absolute inset-y-0 left-0 flex items-center"
                    animate={{ left: ["0%", "100%"] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent shadow-lg shadow-accent/40" />
                  </motion.div>
                  {[0, 50, 100].map((pos) => (
                    <div
                      key={pos}
                      className="absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted-foreground/40"
                      style={{ left: `${pos}%` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {hobbies.secondary.link && (
              <a
                href={hobbies.secondary.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5"
              >
                <SecondaryLinkIcon className="h-4 w-4" />
                {hobbies.secondary.linkLabel}
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Everything else - hidden when `extras` is empty. */}
      {hobbies.extras.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-3">
          {hobbies.extras.map((item, i) => {
            const Icon = hobbyIcons[item.icon] ?? Feather;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                className="rounded-2xl border border-border bg-card p-5 transition-all hover:border-accent/30"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    extraColors[i % extraColors.length]
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="mt-4 text-base font-bold text-card-foreground">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
