"use client";

import { useState } from "react";
import Link from "next/link";
import type { Shiur } from "@/lib/types";
import { useAudioPlayer } from "./AudioPlayerProvider";
import ShiurCard from "./ShiurCard";

const PAGE_SIZE = 30;

export default function AllShiurimClient({ shiurim }: { shiurim: Shiur[] }) {
  const [shown, setShown] = useState(PAGE_SIZE);
  const { playShiur, playerState } = useAudioPlayer();
  const visible = shiurim.slice(0, shown);

  return (
    <main className="min-h-screen">
      <section className="bg-navy py-12 md:py-16 px-6 text-center">
        <h1 className="serif-heading text-primary text-4xl md:text-5xl font-bold mb-4">All Shiurim</h1>
        <p className="text-white/80 text-lg font-light">
          Every shiur from Rav Dovid Steinhauer, newest first
        </p>
      </section>

      <section className="py-12 px-6 bg-bg-light">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/shiurim"
            className="inline-block mb-8 text-primary font-semibold text-sm hover:text-primary-light transition-colors"
          >
            &larr; Back to Shiurim
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((shiur) => (
              <ShiurCard
                key={shiur.id}
                shiur={shiur}
                onPlay={playShiur}
                isCurrentlyPlaying={playerState.currentShiur?.id === shiur.id && playerState.isPlaying}
                isCurrent={playerState.currentShiur?.id === shiur.id}
              />
            ))}
          </div>

          {shown < shiurim.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShown((n) => n + PAGE_SIZE)}
                className="inline-block bg-primary text-navy font-bold px-8 py-3 rounded-xl hover:bg-primary-light transition-colors"
              >
                Show more shiurim
              </button>
              <p className="mt-3 text-navy/50 text-sm">
                Showing {shown.toLocaleString()} of {shiurim.length.toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
