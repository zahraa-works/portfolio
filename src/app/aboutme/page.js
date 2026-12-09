import Image from "next/image";

export const metadata = {
  title: "About Me | Al-Zahraa Mohammad",
  description:
    "Informatics Engineer specialized in Artificial Intelligence and Full-Stack Web Developer.",
};

const nlpStages = [
  {
    step: "01 — Classic Sequence Modeling",
    model: "LSTM Network",
    task: "Text Generation",
    detail:
      "Built recurrent sequence modeling to generate coherent text continuations from learned patterns.",
  },
  {
    step: "02 — Contextual Understanding",
    model: "BERT Transformer",
    task: "Multi-Domain Text Classification",
    detail:
      "Classified texts into categories such as political, economic, and general domains with contextual embeddings.",
  },
  {
    step: "03 — Generative Translation",
    model: "GPT Architecture",
    task: "Arabic Translation",
    detail:
      "Translated processed outputs into fluent Arabic, completing an evolutionary pipeline from LSTM to BERT to GPT.",
  },
];

export default function AboutMePage() {
  return (
    <main
      dir="ltr"
      className="relative min-h-screen bg-neutral-950 text-gray-200 pt-28 pb-16 px-6 md:px-12 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45"
        style={{
          backgroundImage: "url('/image/bg.jpg')",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <section className="rounded-3xl border border-cyan-400/25 bg-neutral-900/80 backdrop-blur-md p-8 md:p-12 shadow-2xl">
          <div className="flex flex-col items-center text-center border-b border-white/10 pb-8">
            <div className="relative w-40 h-40 md:w-44 md:h-44 rounded-2xl p-1 bg-gradient-to-tr from-cyan-400/70 via-blue-500/40 to-neutral-800 shadow-lg shadow-cyan-500/10 mb-6">
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-neutral-950">
                <Image
                  src="/image/prof1.jpeg"
                  alt="Al-Zahraa Mohammad"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
            </div>

            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400 mb-2">
              ABOUT ME
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Al-Zahraa Mohammad
            </h1>

            <p className="mt-2 text-sm md:text-base text-cyan-300/90 font-medium">
              Informatics Engineer (AI Specialization) &bull; Full-Stack Web Developer
            </p>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-neutral-950/70 px-4 py-1.5 text-xs text-gray-300">
              <svg
                className="w-3.5 h-3.5 text-cyan-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
                />
              </svg>
              <span>Syria &bull; Latakia University (formerly Tishreen University)</span>
            </div>

            {/* زر تحميل الـ CV */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/cv/Al-Zahraa-Mohammad-CV.pdf"
                download="Al-Zahraa-Mohammad-CV.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-neutral-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-neutral-900"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"
                  />
                </svg>
                <span>Download CV</span>
              </a>

              <a
                href="/CV/CVFINAL.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-neutral-950/70 px-5 py-2.5 text-sm font-medium text-cyan-300 transition hover:border-cyan-400 hover:bg-neutral-900"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
                <span>Preview CV</span>
              </a>
            </div>
          </div>

          <div className="mt-8 space-y-5 text-gray-300 text-base md:text-lg leading-relaxed">
            <p>
              I am <strong className="text-white font-semibold">Al-Zahraa Mohammad</strong> from{" "}
              <strong className="text-white font-semibold">Syria</strong>, an Informatics Engineer
              specializing in <strong className="text-cyan-300 font-medium">Artificial Intelligence</strong>{" "}
              and a graduate of{" "}
              <strong className="text-white font-semibold">
                Latakia University (formerly Tishreen University)
              </strong>
              .
            </p>

            <p>
              During my university studies, I worked on applied AI projects, culminating in my
              graduation project: an end-to-end Natural Language Processing pipeline designed to
              demonstrate the evolution of language models from classic neural networks to modern
              transformers—combining <strong className="text-white font-medium">LSTM</strong> for text
              generation, <strong className="text-white font-medium">BERT</strong> for topic
              classification (political, economic, and other categories), and{" "}
              <strong className="text-white font-medium">GPT</strong> for Arabic translation.
            </p>

            <p>
              After graduation, I expanded my engineering foundation into{" "}
              <strong className="text-cyan-300 font-medium">Full-Stack Web Development</strong>,
              building my skills from core programming and relational database fundamentals up to
              modern web architectures—allowing me to design and deliver complete, reliable software
              systems from backend logic to user interface.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}