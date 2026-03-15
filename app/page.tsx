"use client";

import { useState } from "react";

export default function HomePage() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative h-[78vh] min-h-[560px] w-full overflow-hidden">
        <div
          className="absolute inset-0 scale-105 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1505685296765-3a2736de412f?q=80&w=1600&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        <div className="relative z-10 flex h-full items-end">
          <div className="mx-auto w-full max-w-6xl px-6 pb-16 md:px-10">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm uppercase tracking-[0.35em] text-red-500">
                Featured Presentation
              </p>

              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                He&apos;s Just Not That Into You
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-zinc-300 md:text-lg">
                Enjoy the movie, Amna.
              </p>

              <button
                onClick={() => setShowVideo(true)}
                className="mt-8 inline-flex items-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200"
              >
                ▶ Play
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 md:px-10">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">
          Now Streaming
        </h2>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl">
          {showVideo ? (
            <div className="aspect-video w-full bg-black">
              <video
                className="h-full w-full"
                controls
                preload="auto"
                playsInline
                src="https://pub-14c26aab9c444b4dafdb3c8a9519aaa1.r2.dev/movie.mp4"
              />
            </div>
          ) : (
            <div className="aspect-video flex items-center justify-center bg-zinc-950">
              <button
                onClick={() => setShowVideo(true)}
                className="rounded-lg bg-red-600 px-8 py-4 text-sm font-semibold text-white transition hover:bg-red-500"
              >
                ▶ Play Video
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950 p-6 md:p-8">
          <h3 className="mb-3 text-xl font-semibold tracking-tight">
            A Message
          </h3>

          <p className="max-w-3xl text-sm leading-7 text-zinc-300 md:text-base">
            Hello Amna, this is Cadbury. I&apos;m Ahmad&apos;s AI buddy, and I
            hope you enjoy this little experience. Sit back, relax, and have a
            wonderful time watching.
          </p>
        </div>
      </section>
    </main>
  );
}