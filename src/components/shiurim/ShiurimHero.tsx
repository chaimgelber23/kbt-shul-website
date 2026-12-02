"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import type { Shiur } from "@/lib/types";
import { useAudioPlayer } from "./AudioPlayerProvider";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatMinutes(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  if (mins >= 60) return `${Math.floor(mins / 60)}h ${mins % 60}m`;
  return `${mins} min`;
}

function NewestShiur({ shiur }: { shiur: Shiur }) {
  const { playShiur, playerState } = useAudioPlayer();
  const isPlaying = playerState.currentShiur?.id === shiur.id && playerState.isPlaying;
  const meta = [shiur.pubDate ? formatDate(shiur.pubDate) : "", shiur.durationSeconds ? formatMinutes(shiur.durationSeconds) : ""]
    .filter(Boolean);

  return (
    <div className="max-w-xl mx-auto mb-8 text-left">
      <div className="flex items-center gap-4 rounded-2xl border border-primary/35 bg-white/[0.06] px-4 py-3">
        <button
          type="button"
          onClick={() => playShiur(shiur)}
          aria-label={isPlaying ? `Pause ${shiur.title}` : `Play ${shiur.title}`}
          className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          style={{
            background: "linear-gradient(145deg, #D0B055 0%, #C4A245 55%, #A88530 100%)",
            boxShadow: "0 4px 14px rgba(168,133,48,0.38), inset 0 1px 0 rgba(255,255,255,0.18)",
          }}
        >
          {isPlaying ? (
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-white translate-x-px" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-primary font-semibold text-[11px] tracking-[0.14em] uppercase">Newest shiur</p>
          <p className="text-white font-bold text-base leading-snug line-clamp-2">{shiur.title}</p>
          {meta.length > 0 && (
            <p className="text-white/55 text-[13px] flex gap-3">
              {meta.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </p>
          )}
        </div>
      </div>
      <div className="mt-3 text-center">
        <Link
          href="/shiurim/latest"
          className="text-primary font-semibold text-sm hover:text-primary-light transition-colors"
        >
          See all shiurim &rarr;
        </Link>
      </div>
    </div>
  );
}

export default function ShiurimHero({ totalCount, newest }: { totalCount: number; newest?: Shiur | null }) {
  const { user } = useAuth();

  return (
    <section className="bg-navy py-12 md:py-24 px-6 text-center">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="max-w-4xl mx-auto"
      >
        <motion.h1
          variants={fadeUp}
          className="serif-heading text-primary text-5xl md:text-6xl font-bold mb-6"
        >
          Shiurim
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="text-white/80 text-xl font-light mb-8"
        >
          Torah from Rav Dovid Steinhauer &mdash; anytime, anywhere
        </motion.p>
        <motion.p
          variants={fadeUp}
          className="text-white/50 text-sm tracking-widest uppercase mb-8"
        >
          {totalCount.toLocaleString()}+ Shiurim Available
        </motion.p>
        {newest && (
          <motion.div variants={fadeUp}>
            <NewestShiur shiur={newest} />
          </motion.div>
        )}
        {user && (
          <motion.div variants={fadeUp}>
            <Link
              href="/my-learning"
              className="inline-flex items-center gap-3 bg-primary text-navy font-bold px-8 py-3.5 rounded-xl hover:bg-primary-light transition-colors shadow-lg shadow-primary/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              My Learning
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
