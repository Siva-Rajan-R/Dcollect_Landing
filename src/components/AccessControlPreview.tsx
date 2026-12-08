"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { AnimationItem } from "lottie-web";
import isolation from "./workspace-isolation.lottie.json";
import permissions from "./workspace-access.lottie.json";
import signIn from "./workspace-sso.lottie.json";
import events from "./workspace-events.lottie.json";
import styles from "./AccessControlPreview.module.css";

const features = [
  {
    label: "Isolation",
    title: "Separate workspaces",
    detail: "Each workspace keeps its own records, files, and members.",
    animation: isolation,
  },
  {
    label: "Permissions",
    title: "Control access per module",
    detail: "Start with one of seven roles and adjust access for individual modules.",
    animation: permissions,
  },
  {
    label: "DAuth SSO",
    title: "Sign in through DAuth",
    detail: "Teams use Debuggers DAuth to authenticate before entering their DCollect workspace.",
    animation: signIn,
  },
  {
    label: "Live events",
    title: "Get updates as they happen",
    detail: "Workspace channels deliver notifications, task assignments, and alerts in real time.",
    animation: events,
  },
];

const roles = [
  { role: "Owner", scope: "Full workspace ownership, billing & lifecycle control" },
  { role: "Admin", scope: "Member management, workspace settings & all modules" },
  { role: "Manager", scope: "Operational oversight across forms, invoices & tasks" },
  { role: "Editor", scope: "Create and modify workspace records, docs & templates" },
  { role: "Contributor", scope: "Submit data, update assigned tasks & add comments" },
  { role: "Viewer", scope: "Read-only inspection of analytics and records" },
  { role: "Guest", scope: "Scoped external participation via workspace invites" },
];

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function SecurityIllustration({
  animationData,
  playing,
  reduceMotion,
}: {
  animationData: (typeof features)[number]["animation"];
  playing: boolean;
  reduceMotion: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    void import("lottie-web/build/player/lottie_light")
      .then(({ default: lottie }) => {
        if (disposed) return;

        const animation = lottie.loadAnimation({
          container,
          renderer: "svg",
          loop: false,
          autoplay: false,
          animationData: structuredClone(animationData),
        });
        animationRef.current = animation;
        animation.addEventListener("DOMLoaded", () => setIsReady(true));
      })
      .catch(() => {
        // The artwork is decorative. Feature and role details remain available.
      });

    return () => {
      disposed = true;
      animationRef.current?.destroy();
      animationRef.current = null;
    };
  }, [animationData]);

  useEffect(() => {
    const animation = animationRef.current;
    if (!isReady || !animation) return;

    if (reduceMotion) animation.goToAndStop(animation.totalFrames - 1, true);
    else if (playing) animation.play();
    else animation.pause();
  }, [isReady, playing, reduceMotion]);

  return <div ref={containerRef} className="h-full w-full" />;
}

export function AccessControlPreview() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [playback, setPlayback] = useState<"autoplay" | "paused" | "preview">("autoplay");
  const [isInView, setIsInView] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const scopeId = useId();
  const reduceMotion = useSyncExternalStore(subscribeToMotionPreference, getMotionPreference, () => false);
  const isAutoplaying = playback === "autoplay";
  const feature = features[activeFeature];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.intersectionRatio >= 0.4);
    }, { threshold: 0.4 });

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || !isAutoplaying || reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveFeature((previous) => (previous + 1) % features.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isInView, isAutoplaying, reduceMotion]);

  return (
    <div className="w-full min-w-0">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-900">How workspace security works</h3>
        {!reduceMotion && (
          <button
            type="button"
            aria-label={isAutoplaying ? "Pause security animation" : "Play security animation"}
            onClick={() => setPlayback(isAutoplaying ? "paused" : "autoplay")}
            className="min-h-9 shrink-0 cursor-pointer rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {isAutoplaying ? "Pause" : "Play"}
          </button>
        )}
      </div>

      <div ref={stageRef} aria-hidden="true" className={styles.stage}>
        {isInView && (
          <SecurityIllustration
            key={feature.label}
            animationData={feature.animation}
            playing={playback !== "paused"}
            reduceMotion={reduceMotion}
          />
        )}
      </div>

      <div id={scopeId} aria-live={isAutoplaying && !reduceMotion ? "off" : "polite"} aria-atomic="true" className="min-h-20 border-t border-slate-200 pt-3">
        <h4 className="text-sm font-semibold text-slate-900">{feature.title}</h4>
        <p className="mt-0.5 text-[13px] leading-snug text-slate-600">{feature.detail}</p>
      </div>

      <div role="group" aria-label="Workspace security features" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {features.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-controls={scopeId}
            aria-pressed={activeFeature === index}
            onClick={() => {
              setPlayback("preview");
              setActiveFeature(index);
            }}
            className="min-h-10 cursor-pointer rounded-lg border border-slate-200 px-1.5 text-xs font-medium text-slate-600 hover:border-blue-300 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 aria-pressed:border-blue-300 aria-pressed:bg-blue-50 aria-pressed:text-blue-800 motion-safe:transition-colors"
          >
            {item.label}
          </button>
        ))}
      </div>

      <details className="mt-4 border-y border-slate-200 py-2.5 text-sm">
        <summary className="cursor-pointer rounded-sm font-medium text-slate-700 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
          Compare all 7 workspace roles
        </summary>
        <dl className="mt-3 space-y-2.5 pl-4 text-xs">
          {roles.map(({ role, scope }) => (
            <div key={role}>
              <dt className="font-semibold text-slate-900">{role}</dt>
              <dd className="mt-0.5 text-slate-600">{scope}</dd>
            </div>
          ))}
        </dl>
      </details>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11.5px] text-slate-500">
        <span>Backed by FastAPI, MongoDB, Redis &amp; MinIO</span>
        <span className="font-mono text-slate-700">TLS 1.3</span>
      </div>
    </div>
  );
}
