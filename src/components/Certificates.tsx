"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  CalendarDays,
  GraduationCap,
  X,
  ZoomIn,
} from "lucide-react";

interface Certificate {
  title: string;
  organization: string;
  date: string;
  category: string;
  image: string;
  description: string;
}

const certificates: Certificate[] = [
  {
    title: "LURS 3rd Student Research Conference 2026",
    organization: "Leading University Research Society (LURS)",
    date: "August 01, 2026",
    category: "Research & Conference",
    image: "/assets/certificates/certificate1.jpeg",
    description:
      'Received a Certificate of Participation for attending the LURS 3rd Student Research Conference 2026, themed "Turning Ideas into Sustainable Solutions for a Better Tomorrow".',
  },
  {
    title: "Assistant Publicity Director – Eye & Dental Camp",
    organization: "Metropolitan University Social Services Club (MUSSC)",
    date: "September 16, 2026",
    category: "Leadership & Volunteering",
    image: "/assets/certificates/certificate2.jpeg",
    description:
      "Received a Certificate of Appreciation in recognition of my contribution and dedicated service as Assistant Publicity Director at the Eye & Dental Camp organized by Metropolitan University Social Services Club.",
  },
  {
    title: "How to Make a CV Good to Great!",
    organization:
      "Department of Business Administration, Metropolitan University",
    date: "Date not specified",
    category: "Workshop & Professional Development",
    image: "/assets/certificates/certificate3.jpeg",
    description:
      'Received a Certificate of Participation for attending the workshop "How to Make a CV Good to Great!", organized by the Department of Business Administration, Metropolitan University, Sylhet.',
  },
];

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedImage]);

  return (
    <>
      <section
        id="certificates"
        className="relative w-full overflow-hidden bg-[var(--background)] px-4 py-16 text-[var(--foreground)] sm:px-6 sm:py-20 md:px-10 lg:px-12 xl:px-16"
      >
        {/* Background Decorations */}
        <div
          className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full blur-[120px]"
          style={{ backgroundColor: "var(--primary)", opacity: 0.08 }}
        />

        <div
          className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full blur-[120px]"
          style={{ backgroundColor: "var(--gold)", opacity: 0.08 }}
        />

        <div className="relative mx-auto w-full max-w-7xl">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 w-full text-center sm:mb-12"
          >
            <div
              className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--secondary)",
                color: "var(--primary)",
              }}
            >
              <Award size={17} className="shrink-0" />
              My Achievements
            </div>

            <h2 className="break-words text-3xl font-bold sm:text-4xl md:text-5xl">
              Certificates &{" "}
              <span style={{ color: "var(--primary)" }}>
                Achievements
              </span>
            </h2>

            <p
              className="mx-auto mt-4 max-w-2xl text-sm leading-6 sm:text-base sm:leading-7"
              style={{ color: "var(--muted)" }}
            >
              A reflection of my learning journey through academic events,
              professional development workshops, and extracurricular
              involvement.
            </p>
          </motion.div>

          {/* Certificates Grid */}
          <div className="grid w-full grid-cols-1 items-stretch gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => (
              <motion.article
                key={certificate.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group flex min-w-0 w-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-shadow hover:shadow-xl"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  boxShadow: "0 4px 15px var(--shadow)",
                }}
              >
                {/* Certificate Image */}
                <button
                  type="button"
                  onClick={() => setSelectedImage(certificate.image)}
                  aria-label={`View ${certificate.title}`}
                  className="relative flex h-52 w-full shrink-0 cursor-zoom-in items-center justify-center overflow-hidden p-4"
                  style={{ backgroundColor: "var(--secondary)" }}
                >
                  <Image
                    src={certificate.image}
                    alt={certificate.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Zoom Overlay */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/35">
                    <div
                      className="scale-75 rounded-full p-3 opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                      style={{
                        backgroundColor: "var(--surface)",
                        color: "var(--primary)",
                      }}
                    >
                      <ZoomIn size={25} />
                    </div>
                  </div>

                  {/* Category */}
                  <span
                    className="pointer-events-none absolute right-2 top-2 max-w-[calc(100%-1rem)] break-words rounded-full px-3 py-1 text-left text-[10px] font-semibold shadow-md sm:right-3 sm:top-3 sm:text-xs"
                    style={{
                      backgroundColor: "var(--primary)",
                      color: "#ffffff",
                    }}
                  >
                    {certificate.category}
                  </span>
                </button>

                {/* Certificate Information */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div
                    className="mb-3 flex min-w-0 items-start gap-2 text-sm leading-5"
                    style={{ color: "var(--primary)" }}
                  >
                    <GraduationCap size={17} className="mt-0.5 shrink-0" />
                    <span className="min-w-0 break-words">
                      {certificate.organization}
                    </span>
                  </div>

                  <h3 className="mb-3 break-words text-lg font-bold leading-snug">
                    {certificate.title}
                  </h3>

                  <div
                    className="mb-4 flex items-center gap-2 text-sm"
                    style={{ color: "var(--muted)" }}
                  >
                    <CalendarDays size={16} className="shrink-0" />
                    <span>{certificate.date}</span>
                  </div>

                  <p
                    className="mb-6 flex-1 break-words text-sm leading-7"
                    style={{ color: "var(--muted)" }}
                  >
                    {certificate.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedImage(certificate.image)}
                    className="inline-flex w-fit max-w-full items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition hover:opacity-80"
                    style={{
                      backgroundColor: "var(--secondary)",
                      color: "var(--primary)",
                    }}
                  >
                    View Certificate
                    <ZoomIn size={16} className="shrink-0" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom Text */}
          <p
            className="mt-10 text-center text-sm leading-6 sm:mt-12"
            style={{ color: "var(--muted)" }}
          >
            Committed to continuous learning, meaningful contributions, and
            professional growth.
          </p>
        </div>
      </section>

      {/* Full-Screen Certificate Preview */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Certificate image preview"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-5"
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
            className="absolute right-3 top-3 z-10 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/25 sm:right-5 sm:top-5 sm:p-3"
          >
            <X size={24} />
          </button>

          <motion.div
            key={selectedImage}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(event) => event.stopPropagation()}
            className="relative h-[80dvh] max-h-[900px] w-full max-w-6xl"
          >
            <Image
              src={selectedImage}
              alt="Certificate preview"
              fill
              sizes="(max-width: 768px) 100vw, 90vw"
              className="rounded-lg object-contain shadow-2xl"
            />
          </motion.div>
        </div>
      )}
    </>
  );
}