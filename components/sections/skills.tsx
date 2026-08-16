"use client";

import { motion } from "framer-motion";
import { skills, sectionCopy } from "@/lib/content";
import {
  Code,
  Wrench,
  Brain,
  Layers,
  Database,
  Cloud,
  type LucideIcon,
} from "lucide-react";

/** Icons selectable from `skills[].icon` in lib/content.ts. */
const iconMap = {
  code: Code,
  layers: Layers,
  database: Database,
  wrench: Wrench,
  brain: Brain,
  cloud: Cloud,
} satisfies Record<string, LucideIcon>;

export function SkillsSection() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {sectionCopy.skills.heading}
        </h2>
        <p className="mt-2 text-muted-foreground">
          {sectionCopy.skills.intro}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((category, i) => {
          const Icon = iconMap[category.icon] ?? Code;
          return (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:border-accent/30 sm:p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-card-foreground">
                {category.category}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
