"use client";

import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Luca Craffonara",
    role: "Hotelier, Hotel Ancora",
    quote:
      "AI Kosmo's intelligent chatbot often gives more convincing answers than what the staff could provide!",
    initials: "LC",
  },
  {
    name: "Monica Gambato",
    role: "Hotelier, Hotel Alexander Caorle",
    quote:
      "We appreciated the kindness, professionalism, flexibility, and the ability to listen to the client's needs. AI Kosmo, you are better and more patient than your chatbot!! 😃",
    initials: "MG",
  },
  {
    name: "Noemi Fontana",
    role: "Hotelier, Wellness Hotel Dolomia",
    quote:
      "AI Kosmo is continuously growing. The attention the two young founders dedicate to their customers is a valuable asset: approachable, capable, proactive, and always open to feedback.",
    initials: "NF",
  },
  {
    name: "Zeno Govoni",
    role: "Hotel Manager, Hotel Annunziata",
    quote:
      "Kosmo allows me to provide 24/7 support with no waiting times. The online booking process is frictionless, leading to a significant increase in direct bookings.",
    initials: "ZG",
  },
];

function StarRow() {
  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-sky-100 bg-sky-50 px-3 py-1 text-sky-700 shadow-sm">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={`star-${index}`}
          aria-hidden
          viewBox="0 0 20 20"
          className="h-4 w-4 fill-current"
        >
          <path d="M9.999 1.667l2.52 5.108 5.638.82-4.08 3.978.963 5.614-5.041-2.65-5.04 2.65.963-5.614-4.08-3.978 5.638-.82L9.999 1.667z" />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-400/80 via-indigo-300/80 to-rose-200/80 text-sm font-semibold text-slate-900 shadow-inner">
      {initials}
    </div>
  );
}

function TestimonialCard({
  name,
  role,
  quote,
  initials,
}: {
  name: string;
  role: string;
  quote: string;
  initials: string;
}) {
  return (
    <div
      className={cn(
        "flex h-[300px] flex-col justify-between rounded-[28px] border border-white/80 bg-[#eaf4ff] p-6 shadow-[0_6px_16px_rgba(63,91,137,0.05)]",
      )}
    >
      <div className="space-y-4">
        <StarRow />
        <p className="text-base leading-7 text-[#4b6796]">{`“${quote}”`}</p>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <Avatar initials={initials} />
        <div>
          <p className="text-sm font-semibold text-[#1f2f4e]">{name}</p>
          <p className="text-xs text-[#7a8cab]">{role}</p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const autoplay = useRef(
    Autoplay({ delay: 4200, stopOnInteraction: false, stopOnMouseEnter: true }),
  );

  return (
    <section
      className="relative overflow-hidden px-4 py-20 sm:px-8 lg:px-16"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 10%, rgba(191, 228, 255, 0.8), transparent 45%), radial-gradient(circle at 85% 20%, rgba(196, 205, 255, 0.6), transparent 45%), radial-gradient(circle at 50% 90%, rgba(223, 243, 255, 0.8), transparent 40%), linear-gradient(135deg, rgba(240, 247, 255, 0.9), rgba(244, 240, 255, 0.9))",
      }}
    >
      <div className="absolute inset-0 opacity-50">
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-sky-200/50 blur-3xl" />
        <div className="absolute right-0 top-32 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-100/60 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-12">
        <div className="text-center">
          <p className="font-display text-5xl font-bold text-[#224a86] md:text-5xl">
            What They Say About Us
          </p>
        </div>

        <Carousel
          opts={{ align: "center", loop: true }}
          plugins={[autoplay.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-6 pb-6">
            {testimonials.map((item, index) => (
              <CarouselItem
                key={item.name}
                className="flex pl-6 md:basis-1/2 lg:basis-1/3"
              >
                <TestimonialCard
                  name={item.name}
                  role={item.role}
                  quote={item.quote}
                  initials={item.initials}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex items-center justify-center gap-4">
            <CarouselPrevious className="static h-14 w-14 translate-y-0 border-2 border-sky-200 bg-white/80 text-sky-700 shadow-sm transition hover:border-sky-500 hover:bg-sky-500 hover:text-white hover:shadow-lg" />
            <CarouselNext className="static h-14 w-14 translate-y-0 border-2 border-sky-200 bg-white/80 text-sky-700 shadow-sm transition hover:border-sky-500 hover:bg-sky-500 hover:text-white hover:shadow-lg" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
