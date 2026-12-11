"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  School,
  BookOpen,
  MapPin,
  CalendarDays,
  Award,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const educationData = [
  {
    level: "01",
    degree: "Bachelor of Science in Engineering",
    subject: "Computer Science & Engineering",
    institution: "Metropolitan University",
    location: "Bateshwar, Sylhet, Bangladesh",
    duration: "2024 – Present",
    status: "Currently Studying",
    description:
      "Currently pursuing a Bachelor's degree in Computer Science & Engineering. My university studies are helping me strengthen my understanding of programming, data structures, algorithms, databases, and software development while building a foundation for my future in technology.",
    icon: GraduationCap,
  },
  {
    level: "02",
    degree: "Higher Secondary Certificate",
    subject: "HSC",
    institution: "Scholarshome Majortilla College",
    location: "Sylhet, Bangladesh",
    duration: "2022",
    result: "4.83",
    resultLabel: "GPA out of 5.00",
    status: "Completed",
    description:
      "Completed my Higher Secondary Certificate in 2022 with a GPA of 4.83 out of 5.00. This stage of my education provided an important academic foundation and prepared me for further studies.",
    icon: BookOpen,
  },
  {
    level: "03",
    degree: "Secondary School Certificate",
    subject: "SSC",
    institution: "Syed Aziz Habib High School",
    location: "Banglabazar, Habiganj, Bangladesh",
    duration: "2020",
    result: "4.59",
    resultLabel: "GPA out of 5.00",
    status: "Completed",
    description:
      "Completed my Secondary School Certificate in 2020, achieving a GPA of 4.59 out of 5.00. This was an important part of my academic journey and the starting point of my higher education.",
    icon: School,
  },
];

export default function Education() {
  const university = educationData[0];
  const previousEducation = educationData.slice(1);

  const UniversityIcon = university.icon;

  return (
    <section
      id="education"
      className="relative w-full overflow-hidden bg-[var(--background)] py-16 transition-colors duration-300 sm:py-20 md:py-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full blur-[120px]"
        style={{
          backgroundColor: "var(--primary)",
          opacity: 0.07,
        }}
      />

      <div
        className="pointer-events-none absolute -bottom-20 right-0 h-80 w-80 rounded-full blur-[120px]"
        style={{
          backgroundColor: "var(--gold)",
          opacity: 0.07,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-14 md:mb-16"
        >
          <div className="mb-4 flex items-center justify-center gap-3 md:justify-start">
            <span
              className="h-px w-8 sm:w-10"
              style={{ backgroundColor: "var(--primary)" }}
            />

            <span
              className="text-xs font-bold uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.2em]"
              style={{ color: "var(--primary)" }}
            >
              Academic Journey
            </span>
          </div>

          <div className="text-center md:text-left">
            <h2
              className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl"
              style={{ color: "var(--foreground)" }}
            >
              Learning Today,
              <span
                className="mt-2 block"
                style={{ color: "var(--primary)" }}
              >
                Building Tomorrow.
              </span>
            </h2>

            <p
              className="mx-auto mt-4 max-w-2xl text-sm leading-7 sm:mt-5 sm:text-base sm:leading-8 md:mx-0"
              style={{ color: "var(--muted)" }}
            >
              Each stage of my education has contributed to my academic growth
              and shaped my interest in technology. From building foundational
              knowledge to studying computer science, my journey continues
              through learning and exploration.
            </p>
          </div>
        </motion.div>

        {/* Featured University Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-14 sm:mb-16"
        >
          <div
            className="group relative overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              boxShadow: "0 12px 40px var(--shadow)",
            }}
          >
            {/* Top Accent */}
            <div
              className="h-1.5 w-full"
              style={{
                background:
                  "linear-gradient(to right, var(--primary), var(--gold))",
              }}
            />

            {/* Background Decoration */}
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl"
              style={{
                backgroundColor: "var(--primary)",
                opacity: 0.07,
              }}
            />

            <div className="relative grid gap-8 p-5 sm:p-8 md:grid-cols-[0.85fr_2fr] md:items-center md:gap-12 md:p-10 lg:p-12">
              {/* University Identity */}
              <div className="flex flex-col items-start">
                <span
                  className="mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider sm:text-xs"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--secondary)",
                    color: "var(--primary)",
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: "var(--primary)" }}
                  />
                  Current Education
                </span>

                <div
                  className="flex h-20 w-20 items-center justify-center rounded-2xl border sm:h-24 sm:w-24"
                  style={{
                    backgroundColor: "var(--secondary)",
                    borderColor: "var(--border)",
                    color: "var(--primary)",
                  }}
                >
                  <UniversityIcon size={43} strokeWidth={1.5} />
                </div>

                <p
                  className="mt-6 text-xs font-bold uppercase tracking-[0.2em]"
                  style={{ color: "var(--muted)" }}
                >
                  Academic Level 01
                </p>

                <div
                  className="mt-3 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: "rgba(101, 195, 176, 0.14)",
                    color: "var(--primary)",
                  }}
                >
                  <CheckCircle2 size={14} />
                  {university.status}
                </div>
              </div>

              {/* University Details */}
              <div className="min-w-0">
                <h3 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl">
                  <span className="text-[var(--foreground)]">
                    Bachelor of{" "}
                  </span>
                  <span className="bg-gradient-to-r from-[#c4b5fd] to-[#8b5cf6] bg-clip-text text-transparent">
                    Science in Engineering
                  </span>
                </h3>

                <p
                  className="mt-3 text-base font-semibold sm:text-lg"
                  style={{ color: "var(--primary)" }}
                >
                  {university.subject}
                </p>

                <div
                  className="my-6 h-px w-full"
                  style={{ backgroundColor: "var(--border)" }}
                />

                <div className="flex min-w-0 items-start gap-3">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: "var(--secondary)",
                      color: "var(--primary)",
                    }}
                  >
                    <UniversityIcon size={21} />
                  </div>

                  <div className="min-w-0">
                    <p
                      className="break-words text-base font-bold sm:text-lg"
                      style={{ color: "var(--foreground)" }}
                    >
                      {university.institution}
                    </p>

                    <div
                      className="mt-2 flex flex-col gap-2 text-xs sm:flex-row sm:flex-wrap sm:gap-x-6 sm:text-sm"
                      style={{ color: "var(--muted)" }}
                    >
                      <span className="flex items-start gap-2">
                        <MapPin size={15} className="mt-0.5 shrink-0" />
                        {university.location}
                      </span>

                      <span className="flex items-center gap-2">
                        <CalendarDays size={15} className="shrink-0" />
                        {university.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <p
                  className="mt-6 text-sm leading-7 sm:text-base sm:leading-8"
                  style={{ color: "var(--muted)" }}
                >
                  {university.description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Previous Education Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-7 sm:mb-9"
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--secondary)",
                color: "var(--primary)",
              }}
            >
              <BookOpen size={20} />
            </div>

            <div>
              <h3
                className="text-xl font-bold sm:text-2xl"
                style={{ color: "var(--foreground)" }}
              >
                Previous Education
              </h3>

              <p
                className="mt-1 text-xs sm:text-sm"
                style={{ color: "var(--muted)" }}
              >
                My completed academic qualifications
              </p>
            </div>
          </div>
        </motion.div>

        {/* HSC and SSC Cards */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
          {previousEducation.map((education, index) => {
            const Icon = education.icon;

            return (
              <motion.div
                key={education.level}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 sm:rounded-3xl"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                  boxShadow: "0 8px 30px var(--shadow)",
                }}
              >
                {/* Card Accent */}
                <div
                  className="h-1 w-full"
                  style={{
                    background:
                      "linear-gradient(to right, var(--primary), var(--gold))",
                  }}
                />

                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  {/* Card Header */}
                  <div className="mb-6 flex items-start justify-between gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl sm:h-14 sm:w-14"
                      style={{
                        backgroundColor: "var(--secondary)",
                        color: "var(--primary)",
                      }}
                    >
                      <Icon size={25} />
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold sm:text-xs"
                      style={{
                        backgroundColor: "var(--secondary)",
                        color: "var(--muted)",
                      }}
                    >
                      <CheckCircle2 size={13} />
                      {education.status}
                    </span>
                  </div>

                  {/* Academic Level and GPA */}
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span
                      className="text-xs font-bold uppercase tracking-[0.18em]"
                      style={{ color: "var(--primary)" }}
                    >
                      Academic Level {education.level}
                    </span>

                    {education.result && (
                      <div
                        className="flex shrink-0 items-center gap-3 rounded-xl border px-3 py-2"
                        style={{
                          borderColor: "rgba(139, 92, 246, 0.25)",
                          backgroundColor: "rgba(139, 92, 246, 0.08)",
                        }}
                      >
                        <div
                          className="flex h-9 w-9 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: "rgba(139, 92, 246, 0.14)",
                            color: "#a78bfa",
                          }}
                        >
                          <Award size={19} />
                        </div>

                        <div>
                          <p
                            className="text-lg font-extrabold leading-none"
                            style={{ color: "var(--foreground)" }}
                          >
                            {education.result}
                            <span className="ml-1 text-xs font-medium text-[#a78bfa]">
                              / 5.00
                            </span>
                          </p>

                          <p
                            className="mt-1 text-[10px] font-bold uppercase tracking-wider"
                            style={{ color: "var(--muted)" }}
                          >
                            GPA Result
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Degree */}
                  <h4
                    className="text-xl font-bold leading-snug sm:text-2xl"
                    style={{ color: "var(--foreground)" }}
                  >
                    {education.degree}
                  </h4>

                  <p
                    className="mt-2 text-sm font-semibold"
                    style={{ color: "var(--primary)" }}
                  >
                    {education.subject}
                  </p>

                  {/* Divider */}
                  <div
                    className="my-5 h-px w-full"
                    style={{ backgroundColor: "var(--border)" }}
                  />

                  {/* Institution */}
                  <div className="flex min-w-0 items-start gap-3">
                    <MapPin
                      size={17}
                      className="mt-0.5 shrink-0"
                      style={{ color: "var(--primary)" }}
                    />

                    <div className="min-w-0">
                      <p
                        className="break-words text-sm font-bold sm:text-base"
                        style={{ color: "var(--foreground)" }}
                      >
                        {education.institution}
                      </p>

                      <p
                        className="mt-1 break-words text-xs sm:text-sm"
                        style={{ color: "var(--muted)" }}
                      >
                        {education.location}
                      </p>
                    </div>
                  </div>

                  {/* Duration and GPA Label */}
                  <div
                    className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                    style={{ color: "var(--muted)" }}
                  >
                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      {education.duration}
                    </span>

                    {education.resultLabel && (
                      <span className="text-xs">
                        {education.resultLabel}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p
                    className="mt-5 flex-1 text-sm leading-7"
                    style={{ color: "var(--muted)" }}
                  >
                    {education.description}
                  </p>

                  {/* Card Footer */}
                  <div
                    className="mt-6 flex items-center justify-between border-t pt-4"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.15em] sm:text-xs"
                      style={{ color: "var(--muted)" }}
                    >
                      Successfully Completed
                    </span>

                    <ArrowUpRight
                      size={19}
                      className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      style={{ color: "var(--primary)" }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}