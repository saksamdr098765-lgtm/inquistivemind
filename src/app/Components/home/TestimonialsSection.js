"use client";

import { BsStars } from "react-icons/bs";
import HOME_CONTENT from "@/app/data/homeContent";

export default function TestimonialsSection() {
  const testimonials = HOME_CONTENT.testimonials;
  const videoStories = testimonials?.videoStories || [];

  if (!videoStories.length) return null;

  return (
    <section
      id="testimonials"
      aria-label="Student Video Feedback"
      className="relative w-full overflow-hidden bg-slate-50/70 py-14 sm:py-20 lg:py-24 text-slate-900"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
        {/* Section Header */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-300/80 bg-yellow-100/70 px-4 py-1.5 text-[11px] sm:text-xs font-bold tracking-[0.25em] text-yellow-950 uppercase shadow-xs">
            <BsStars className="text-yellow-600" />
            <span>{testimonials.eyebrow}</span>
          </div>

          <h2 className="mt-3.5 sm:mt-4 text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 leading-tight">
            {testimonials.title}
          </h2>

          {testimonials.subtitle && (
            <p className="mt-2 text-xs sm:text-sm md:text-base text-slate-600 font-normal leading-relaxed max-w-xl mx-auto px-2">
              {testimonials.subtitle}
            </p>
          )}
        </header>

        {/* Video Cards: Mobile Snap Carousel + Desktop Grid */}
        <div className="mt-8 sm:mt-12 flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 sm:pb-0 scrollbar-none">
          {videoStories.map((story) => (
            <article
              key={story.id}
              className="w-[84vw] max-w-[340px] sm:w-auto shrink-0 snap-center flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm"
            >
              <div className="relative aspect-[4/5] w-full bg-slate-900 overflow-hidden">
                <video
                  controls
                  preload="none"
                  poster={story.poster}
                  title={story.videoTitle}
                  playsInline
                  className="h-full w-full object-cover bg-slate-900"
                >
                  <source src={story.video} type="video/mp4" />
                  <track
                    kind="captions"
                    src={story.captionsUrl}
                    srcLang="en"
                    label="English"
                    default
                  />
                  Your browser does not support video playback.
                </video>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                    {story.course}
                  </span>

                  <h3 className="mt-2.5 text-base sm:text-lg font-extrabold text-slate-950 tracking-tight leading-snug">
                    {story.videoTitle}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {story.caption}
                  </p>
                </div>

                <details className="mt-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <summary className="cursor-pointer font-semibold text-amber-900 hover:text-amber-950">
                    Video summary &amp; transcript
                  </summary>
                  <p className="mt-1.5 leading-relaxed text-slate-600">
                    {story.transcript}
                  </p>
                </details>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-2 sm:hidden text-center text-[10px] text-slate-500 font-medium">
          ← Swipe to view all student videos →
        </p>
      </div>
    </section>
  );
}
