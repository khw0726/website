import Link from "next/link";
import Image from "next/image";
import projects from "@/data/projects";

const categoryColors: Record<string, string> = {
  Research: "bg-indigo-50 text-indigo-600",
  Course: "bg-slate-100 text-slate-500",
  "Side Project": "bg-emerald-50 text-emerald-600",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-10 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="font-medium text-slate-900 hover:text-indigo-600 transition-colors">
            Hyunwoo Kim
          </Link>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
             <Link href="/projects" className="hover:text-slate-900 font-medium transition-colors">
              Projects
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-6 pt-24 pb-24">
        <h1 className="text-2xl font-semibold text-slate-900 mb-4">
          Projects
        </h1>
        <p className="text-slate-600 text-sm mb-12">
          A collection of my research projects (both published and unpublished) and side projects.
        </p>
        <div className="flex flex-col gap-14">

          {projects.map((project, i) => (
            <article key={i} id={project.slug}>
              {/* Header */}
              <div className="flex items-baseline justify-between gap-4 mb-1">
                <h2 className="text-lg font-semibold text-slate-900">{project.title}</h2>
                <span className="text-sm text-slate-400 flex-shrink-0">{project.year}</span>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[project.category]}`}
                >
                  {project.category}
                </span>
                <span className="text-sm text-slate-500">{project.description}</span>
              </div>

              {/* Media */}
              {project.video && (
                <div className="relative w-full aspect-video mb-6 rounded-lg overflow-hidden bg-slate-50">
                  <video
                    src={project.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              {!project.video && project.image && (
                <div className="mb-6 rounded-lg overflow-hidden bg-slate-50">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="w-full h-auto"
                  />
                </div>
              )}

              {/* Problem */}
              <div className="mb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Problem
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">{project.problem}</p>
              </div>

              {/* What was built */}
              <div className="mb-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  What I built
                </p>
                <p className="text-slate-800 text-sm leading-relaxed">{project.what}</p>
              </div>

              {/* Tech stack */}
              {project.techStack.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-slate-50 border border-slate-200 text-slate-500 px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              {/* Links */}
              <div className="flex gap-4 flex-wrap">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-indigo-600 hover:underline"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>

              {/* Divider (not after last item) */}
              {i < projects.length - 1 && (
                <hr className="mt-14 border-slate-100" />
              )}
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
