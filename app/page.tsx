import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import papers from "@/data/papers";
import { profile, education } from "@/data/profile";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-10 bg-white/90 backdrop-blur border-b border-slate-100">
        <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-medium text-slate-900">{profile.name}</span>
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

      <main className="max-w-2xl mx-auto px-6 pt-32 pb-24">
        {/* Hero */}
        <section className="flex gap-8 items-start mb-20">
          <Image
            src={profile.photo}
            alt={profile.name}
            width={96}
            height={96}
            className="rounded-full object-cover flex-shrink-0 mt-1"
          />
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 mb-1">{profile.name}</h1>
            <p className="text-slate-500 text-sm mb-3">{profile.title}</p>
            <div className="text-slate-700 leading-relaxed mb-4">
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
                  strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
                  em: ({ children }) => <em className="italic">{children}</em>,
                  a: ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">{children}</a>,
                }}
              >
                {profile.bio}
              </ReactMarkdown>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mb-20">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">
            Contact
          </h2>
          {/* <p className="text-slate-600 text-sm mb-4">{profile.email}</p> */}
          <div className="flex gap-4 text-sm flex-wrap">
            {profile.social.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:underline"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              CV (PDF)
            </a>
          </div>
        </section>

        {/* Research */}
        <section id="research" className="mb-20">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
            Research
          </h2>
          <div className="flex flex-col gap-8">
            {papers.map((paper, i) => (
              <div key={i} className="border-l-2 border-slate-100 pl-5">
                <p className="text-slate-900 font-medium leading-snug mb-1">{paper.title}</p>
                <p className="text-sm text-slate-500 mb-2">{paper.authors}</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-xs text-slate-400">{paper.venue}</span>
                  {paper.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-indigo-600 hover:underline"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                  {paper.projectSlug && (
                    <Link
                      href={`/projects#${paper.projectSlug}`}
                      className="text-xs text-indigo-600 hover:underline"
                    >
                      Project ↗
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
            Education
          </h2>
          <div className="flex flex-col gap-6">
            {education.map((ed, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-44 flex-shrink-0 text-sm text-slate-400 pt-0.5">
                  {ed.period}
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">{ed.degree}</p>
                  <p className="text-slate-500 text-sm">
                    {ed.school} · {ed.note}
                    {ed.link && (
                      <>
                        {" · "}
                        <a
                          href={ed.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 hover:underline"
                        >
                          {ed.link.label}
                        </a>
                      </>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        
      </main>
    </div>
  );
}
