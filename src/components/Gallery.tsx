import { motion } from "framer-motion";
import { codingGallery } from "../data/content";
import { MotionSection } from "./MotionSection";
import { SectionHeading } from "./SectionHeading";

/** 3-column bento: one hero tile + five tiles */
const spans = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
  "md:col-span-1",
] as const;

export function Gallery() {
  return (
    <MotionSection id="gallery" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Gallery"
          eyebrowClass="text-pink-300/90"
          title="Scenes from the craft"
          description="A few coding-adjacent visuals that match how I work — deep focus, terminals, editors, and shipping real software. Swap these for your own photos in src/data/content.ts anytime."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-4 md:[grid-auto-rows:minmax(160px,1fr)]">
          {codingGallery.map((item, i) => (
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 400, damping: 28 } }}
              className={[
                "group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/40 shadow-lg",
                spans[i] ?? "",
              ].join(" ")}
            >
              <div className="relative aspect-[4/3] h-full min-h-[200px] w-full md:min-h-[180px] md:aspect-auto">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={800}
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={i === 0 ? "high" : "low"}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent opacity-90 transition group-hover:opacity-95" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-sm font-semibold text-white">{item.caption}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">{item.alt}</p>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          Placeholder imagery — swap the <code className="text-pink-300/90">codingGallery</code> URLs in{" "}
          <code className="text-pink-300/90">content.ts</code> for your own photos.
        </p>
      </div>
    </MotionSection>
  );
}
