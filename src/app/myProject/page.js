"use client";

import { useState } from "react";

export function PlayIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export function ExternalLinkIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14 3h7m0 0v7m0-7L10 14m-4 0H5a2 2 0 00-2 2v3a2 2 0 002 2h14a2 2 0 002-2v-1"
      />
    </svg>
  );
}

const content = {
  en: {
    eyebrow: "PORTFOLIO SHOWCASE",
    pageTitle: "Projects",
    pageSubtitle:
      "Architecture overview, role-based workflows, local walkthrough video, YouTube demo, and live deployment.",
    switchButton: "العربية",
    videoFallback: "Your browser does not support the video tag.",
    youtubeLabel: "Watch Full Video Demo on YouTube",
    liveLabel: "Try Live App on Netlify",
    liveBadge: "Live",
    projects: [
      {
        id: 1,
        title: "Enterprise Resource Planning (ERP) & Inventory Management System",
        tag: "FULL-STACK WEB",
        summary:
          "A full-stack, scalable ERP web application built with Next.js, Prisma, and MySQL. Protected by custom Next.js Middleware, the system enforces strict Role-Based Access Control (RBAC) and dynamically adapts the interface and permissions based on the user's role:",
        roles: [
          {
            label: "Public Visitors & Customers",
            text: "Browse products smoothly by category and type, view pricing and details, and place orders (for authenticated customers).",
          },
          {
            label: "Warehouse Managers",
            text: "Send instant stock restock requests to the Admin with real-time read-receipt notifications, and manage inventory distribution across company branches (Branch 1, Branch 2, etc.).",
          },
          {
            label: "Administrators",
            text: "Complete control over employees, custom roles, dynamic permissions, branches, categories, types, and products. Includes an interactive analytics dashboard featuring daily sales charts, order tracking tables, and total revenue metrics.",
          },
        ],
        exploreTitle: "How to Explore This Project",
        exploreItems: [
          {
            label: "Watch Full Video Demo (Recommended)",
            text: "For a complete, smooth walkthrough of all features—including real-time notifications, role workflows, and the analytics dashboard—watch the full video demonstration on YouTube below.",
          },
          {
            label: "Try the Live App",
            text: "You can also explore and test the live application directly via Netlify.",
          },
        ],
        performanceNote:
          "Both the frontend (Netlify) and the cloud MySQL database are hosted on free-tier plans, so initial loading and database queries may take a few extra seconds. For a fast, uninterrupted overview of the entire system, please check out the YouTube walkthrough!",
        localVideoSrc: "/video/video.mp4",
        localVideoPoster: "/image/p1.jpg",
        youtubeUrl: "https://youtu.be/ovxVXFkI980?si=AO9fcYlbK6w5qSf9",
        liveUrl: "https://erp-sys-44y5.netlify.app",
      },
    ],
  },
  ar: {
    eyebrow: "معرض الأعمال",
    pageTitle: "المشاريع",
    pageSubtitle:
      "نظرة شاملة على النظام، وصلاحيات الأدوار، وفيديو تعريفي محلي، وعرض يوتيوب، ورابط النسخة المباشرة.",
    switchButton: "English",
    videoFallback: "متصفحك لا يدعم تشغيل الفيديو.",
    youtubeLabel: "مشاهدة الفيديو الكامل على YouTube",
    liveLabel: "تجربة التطبيق مباشرة عبر Netlify",
    liveBadge: "مباشر",
    projects: [
      {
        id: 1,
        title: "نظام تخطيط موارد المؤسسات وإدارة المخزون (ERP System)",
        tag: "تطوير ويب متكامل",
        summary:
          "تطبيق ويب متكامل وقابل للتوسع لإدارة الموارد والمنتجات، مبني بالكامل باستخدام تقنيات Next.js و Prisma و MySQL. يتميز النظام بحماية عالية للمسارات عبر Next.js Middleware مع نظام صلاحيات متقدم (RBAC) يغيّر الواجهة والوظائف ديناميكياً حسب دور كل مستخدم:",
        roles: [
          {
            label: "الزوار والعملاء (Customers)",
            text: "تصفح المنتجات بسهولة حسب القسم والنوع، عرض التفاصيل والأسعار، وإمكانية الشراء وإتمام الطلبات للمستخدمين المسجلين.",
          },
          {
            label: "مديرو المستودعات (Warehouse)",
            text: "إرسال طلبات تمويل بالمنتجات مباشرة إلى الأدمن عبر نظام إشعارات فوري (يُظهر حالة قراءة الإشعار من قبل الأدمن)، بالإضافة إلى إدارة وتوزيع المنتجات على فروع الشركة المختلفة.",
          },
          {
            label: "المدير العام (Admin)",
            text: "تحكم كامل في إدارة الموظفين، إنشاء الأدوار والصلاحيات الديناميكية، إضافة الفروع والأقسام والأنواع والمنتجات، مدعوماً بلوحة تحكم تحليلية تعرض رسوماً بيانية للمبيعات اليومية، وجداول الطلبات، وإجمالي الأرباح.",
          },
        ],
        exploreTitle: "طرق استكشاف المشروع",
        exploreItems: [
          {
            label: "مشاهدة الفيديو الكامل (موصى به)",
            text: "لرؤية شرح شامل وسريع لجميع ميزات النظام—بما في ذلك الإشعارات الفورية، وتنقل الصلاحيات، ولوحة الإحصائيات—يمكنك مشاهدة العرض الكامل على YouTube أدناه.",
          },
          {
            label: "تجربة التطبيق مباشرة",
            text: "يمكنك أيضاً فتح المشروع وتجربته بشكل حي عبر منصة Netlify.",
          },
        ],
        performanceNote:
          "نظراً لأن الواجهة الأمامية (Netlify) وقاعدة البيانات السحابية (MySQL) مرفوعتان على خطط استضافة مجانية، فقد يستغرق التحميل الأولي أو استجابة قاعدة البيانات بضع ثوانٍ إضافية. للحصول على عرض سريع وواضح لكامل تفاصيل العمل، يُنصح بمشاهدة فيديو اليوتيوب.",
        localVideoSrc: "/video/video.mp4",
        localVideoPoster: "/image/p1.jpg",
        youtubeUrl: "https://youtu.be/ovxVXFkI980?si=AO9fcYlbK6w5qSf9",
        liveUrl: "https://erp-sys-44y5.netlify.app",
      },
    ],
  },
};

export default function ProjectsPage() {
  const [lang, setLang] = useState("en"); // "en" | "ar"
  const backgroundUrl = "/image/bg.jpg";
  const t = content[lang];
  const isArabic = lang === "ar";

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-screen bg-[#0F1922] text-gray-200 pt-28 pb-16 px-6 md:px-12 overflow-hidden"
    >
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-25 pointer-events-none z-0"
        style={{ backgroundImage: `url(${backgroundUrl})` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#0F1922]/85 via-[#0F1922]/90 to-[#0F1922]/95 pointer-events-none z-0" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-400 font-semibold mb-2">
              {t.eyebrow}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-white">{t.pageTitle}</h1>
            <p className="mt-2 text-sm text-gray-400">{t.pageSubtitle}</p>
          </div>

          <button
            type="button"
            onClick={toggleLanguage}
            className="shrink-0 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400/60 transition-colors cursor-pointer"
          >
            {t.switchButton}
          </button>
        </div>

        <div className="space-y-12">
          {t.projects.map((project) => (
            <article
              key={project.id}
              className="rounded-3xl border border-cyan-400/25 bg-[#13202C]/90 backdrop-blur-md p-6 md:p-8 shadow-2xl space-y-6"
            >
              <div className="rounded-2xl border border-white/10 bg-[#0F1922]/85 p-5 md:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl md:text-2xl font-bold text-white">{project.title}</h2>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
                    {project.tag}
                  </span>
                </div>

                <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                  {project.summary}
                </p>

                <ul className="space-y-2.5 text-sm text-gray-300 leading-relaxed">
                  {project.roles.map((role, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                      <div>
                        <span className="font-semibold text-cyan-300">{role.label}: </span>
                        <span>{role.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-white/10 space-y-2.5">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    <span>{project.exploreTitle}</span>
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {project.exploreItems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-cyan-400 font-bold">-</span>
                        <div>
                          <span className="font-semibold text-gray-100">{item.label}: </span>
                          <span>{item.text}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs sm:text-sm text-amber-200 leading-relaxed">
                  {project.performanceNote}
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0F1922]">
                <video
                  src={project.localVideoSrc}
                  poster={project.localVideoPoster}
                  controls
                  preload="none"
                  className="w-full max-h-[440px] object-cover bg-black"
                >
                  {t.videoFallback}
                </video>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={project.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-between gap-3 rounded-xl border border-cyan-400/25 bg-[#0F1922]/90 px-4 py-3 text-sm font-medium text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <PlayIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{t.youtubeLabel}</span>
                  </span>
                  <ExternalLinkIcon className="w-4 h-4 text-cyan-400/80 shrink-0" />
                </a>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-gradient-to-r from-cyan-500/15 to-blue-600/15 px-4 py-3 text-sm font-semibold text-white hover:border-cyan-400/60 hover:from-cyan-500/25 hover:to-blue-600/25 transition-all"
                >
                  <span className="flex items-center gap-2.5">
                    <ExternalLinkIcon className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{t.liveLabel}</span>
                  </span>
                  <span className="text-xs text-cyan-300">{t.liveBadge}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}