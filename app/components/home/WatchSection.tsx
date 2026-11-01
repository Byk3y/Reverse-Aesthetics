"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const YT_ORIGIN = "https://www.youtube.com";

/** Sends a command to an embedded player. Needs `enablejsapi=1` on the embed;
    talks to the iframe directly, so no YouTube API script is loaded. */
function ytCommand(frame: HTMLIFrameElement | null, func: "pauseVideo") {
  frame?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), YT_ORIGIN);
}

/** Asks the player to start posting state changes back to this page */
function ytListen(frame: HTMLIFrameElement | null, id: string) {
  frame?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id, channel: "widget" }), YT_ORIGIN);
}

type Short = {
  id: string;
  label: string;
  title: string;
  tone: string;
};

const SHORTS: Short[] = [
  {
    id: "b_QI7MPNxtI",
    label: "Facial profile balancing",
    title: "We don't change you. We bring out what's hidden.",
    tone: "bg-[#e4edf1]",
  },
  {
    id: "nJpj2B81yHE",
    label: "Facial profile balancing",
    title: "Harmonized facial proportions, without surgery.",
    tone: "bg-[#e4f1f2]",
  },
  {
    id: "NDqA7ZymnQg",
    label: "Hair restoration",
    title: "A natural hairline, restored step by step.",
    tone: "bg-[#efe6ea]",
  },
  {
    id: "I-H5nke67J0",
    label: "Scalp bumps & AKN",
    title: "Why scalp bumps are so hard to treat.",
    tone: "bg-[#f0e9e2]",
  },
];

export function WatchSection() {
  // Only one short plays at a time; starting another pauses the rest
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="watch" className="bg-[#f7f4f0] [.thread-page_&]:bg-[#f7f4f0]/70 py-[70px] md:py-[100px]">
      <div className="mx-auto max-w-[1160px] px-[20px] md:px-[40px]">
        <div className="motion-heading mb-[34px] flex flex-col gap-[18px] md:mb-[46px] md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-[10px] text-[12px] font-bold uppercase tracking-[0.14em] text-[var(--color-clinic-teal)]">
              Watch the difference
            </p>
            <h2 className="max-w-[620px] text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--color-clinic-navy)] md:text-[44px]">
              Real treatments, on camera. Tap play to watch.
            </h2>
          </div>
          <p className="max-w-[280px] text-[15px] leading-[1.6] text-[#5f6c69] md:pb-[6px] md:text-right">
            Short, real, unscripted moments from our treatment rooms in Lagos and Abuja.
          </p>
        </div>

        {/* Phones get a swipeable row: four stacked shorts would be a very long
            scroll, and a 2-up grid makes the inline player too small to use.
            Tablet and desktop get a 2×2 grid (four across made them too small). */}
        <div className="-mx-[20px] flex snap-x snap-mandatory scroll-px-[20px] gap-[14px] overflow-x-auto px-[20px] pb-[4px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-auto md:grid md:max-w-[840px] md:grid-cols-2 md:gap-[18px] md:overflow-visible md:px-0 md:pb-0">
          {SHORTS.map((short) => (
            <ShortCard
              key={short.id}
              short={short}
              active={activeId === short.id}
              onPlay={setActiveId}
            />
          ))}
        </div>

        <p className="mt-[30px] text-center text-[13px] text-[#6f7774]">
          More behind-the-scenes clips on our{" "}
          <a
            href="https://www.youtube.com/@reverse-aesthetics"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[var(--color-clinic-teal)] underline-offset-4 hover:underline"
          >
            YouTube channel
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function ShortCard({
  short,
  active,
  onPlay,
}: {
  short: Short;
  active: boolean;
  onPlay: (id: string) => void;
}) {
  // Once started, the iframe stays mounted so a paused video keeps its place.
  // Pausing itself is YouTube's own control (tap the video).
  const [started, setStarted] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const thumbnail = `https://i.ytimg.com/vi/${short.id}/hqdefault.jpg`;

  // Another short started: pause this one
  useEffect(() => {
    if (started && !active) ytCommand(frameRef.current, "pauseVideo");
  }, [started, active]);

  // Pause once it's mostly out of view, e.g. swiped away in the mobile row,
  // where it would otherwise keep playing with no way to reach its controls
  useEffect(() => {
    const card = cardRef.current;
    if (!started || !card) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.5) ytCommand(frameRef.current, "pauseVideo");
      },
      { threshold: [0, 0.5] }
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, [started]);

  // Resuming with YouTube's own play control happens inside the cross-origin
  // iframe, so listen for the player's state reports (1 = playing) to make it
  // the active short and pause the others
  useEffect(() => {
    if (!started) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== YT_ORIGIN || e.source !== frameRef.current?.contentWindow) return;
      let data: { event?: string; info?: unknown } | null = null;
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : null;
      } catch {
        return;
      }
      const state =
        data?.event === "onStateChange"
          ? data.info
          : data?.event === "infoDelivery"
            ? (data.info as { playerState?: number } | undefined)?.playerState
            : undefined;
      if (state === 1) onPlay(short.id);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [started, onPlay, short.id]);

  return (
    <figure
      ref={cardRef}
      className={`motion-card motion-lift ${short.tone} w-[72%] shrink-0 snap-start overflow-hidden rounded-[8px] p-[14px] sm:w-[44%] md:w-auto`}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[8px] bg-white/35">
        {started ? (
          <iframe
            ref={frameRef}
            // the player only reports its state once told someone is listening
            onLoad={() => ytListen(frameRef.current, short.id)}
            src={`${YT_ORIGIN}/embed/${short.id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
            title={short.label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setStarted(true);
              onPlay(short.id);
            }}
            aria-label={`Play video: ${short.label}`}
            className="group absolute inset-0 block h-full w-full"
          >
            <Image
              src={thumbnail}
              alt={short.label}
              fill
              sizes="(min-width: 768px) 400px, 72vw"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(35,32,29,0)_45%,rgba(35,32,29,0.55)_100%)]" />
            <span className="absolute left-1/2 top-[44%] flex h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[var(--color-clinic-navy)] shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-white">
              <Play className="ml-[2px] h-[24px] w-[24px] fill-current" aria-hidden />
            </span>
            <span className="absolute right-[10px] top-[10px] inline-flex items-center gap-[5px] rounded-full bg-black/55 px-[10px] py-[5px] text-[10px] font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm">
              <span className="h-[7px] w-[7px] rounded-full bg-[#ff3d3d]" aria-hidden />
              Watch
            </span>
          </button>
        )}
      </div>

      <figcaption className="px-[4px] pb-[8px] pt-[16px]">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-clinic-teal)]">
          {short.label}
        </p>
        <h3 className="mt-[6px] text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-[var(--color-clinic-navy)]">
          {short.title}
        </h3>
      </figcaption>
    </figure>
  );
}