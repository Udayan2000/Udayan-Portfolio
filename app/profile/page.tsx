'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  PERSONAL_INFO,
  PROFILE_DOSSIER,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
} from '@/data/portfolio-data';
import {
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  CheckCircleIcon,
  BriefcaseIcon,
  GraduationCapIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ThumbsUpIcon,
  FileTextIcon,
  CheckIcon,
  GlobeIcon,
} from '@/components/ui/icons';
import { Button } from '@/components/ui/button';

type ViewMode = 'linkedin' | 'document';

export default function ProfilePage() {
  const [viewMode, setViewMode] = useState<ViewMode>('linkedin');

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/Udayan_Ghosh_CV.pdf';
    link.download = 'Udayan_Ghosh_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintCV = () => {
    setViewMode('document');
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors print:bg-white print:text-black">

      {/* Top Floating Control Bar */}
      <div className="sticky top-0 z-40 flat-panel border-b border-zinc-200 dark:border-zinc-800 py-2.5 px-4 sm:px-8 print:hidden">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 flex-wrap">

          {/* Back to Home Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#06b6d4] transition-colors"
          >
            <span>← Back to Portfolio Landing</span>
          </Link>

          {/* View Mode Toggle: LinkedIn Profile vs Executive CV Document */}
          <div className="flex items-center gap-1 p-1 rounded-[4px] bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setViewMode('linkedin')}
              className={`flex items-center gap-1.5 h-[36px] px-3 rounded-[4px] text-xs font-bold transition-all duration-200 cursor-pointer ${
                viewMode === 'linkedin'
                  ? 'bg-[#0219ac] text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn Profile View</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('document')}
              className={`flex items-center gap-1.5 h-[36px] px-3 rounded-[4px] text-xs font-bold transition-all duration-200 cursor-pointer ${
                viewMode === 'document'
                  ? 'bg-[#0219ac] text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <FileTextIcon className="w-3.5 h-3.5" />
              <span>Executive CV Document</span>
            </button>
          </div>

          {/* Print & Download Controls */}
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handlePrintCV}>
              <span>Print CV</span>
            </Button>
            <Button variant="outline" onClick={handleDownloadCV}>
              <DownloadIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
              <span>Download CV (PDF)</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 print:p-0 print:max-w-none">

        {/* ============================================================== */}
        {/* VIEW 1: LINKEDIN PROFILE VIEW */}
        {/* ============================================================== */}
        {viewMode === 'linkedin' && (
          <div className="space-y-5">

            {/* 1. Header Card */}
            <div className="rounded-[4px] overflow-hidden realistic-card border border-zinc-200 dark:border-zinc-800">
              {/* Cover Banner */}
              <div
                className="h-40 sm:h-52 w-full relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #0e7490 0%, #0891b2 50%, #06b6d4 100%)',
                }}
              >
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="absolute top-3 right-3 bg-black/40 px-2.5 py-0.5 rounded-[4px] text-white text-[11px] font-mono border border-white/20">
                  Web Developer · Full-Stack &amp; WordPress
                </div>
              </div>

              {/* Profile Bar */}
              <div className="px-6 sm:px-8 pb-7 pt-0 relative">
                {/* Avatar */}
                <div className="relative -mt-16 sm:-mt-20 mb-3.5 inline-block">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-zinc-900 bg-zinc-900 text-white flex items-center justify-center font-black text-2xl relative overflow-hidden">
                    <span className="text-gradient-cyan">UG</span>
                    <div className="absolute inset-0 rounded-full border-3 border-[#06b6d4] pointer-events-none" />
                  </div>
                  <div
                    className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-zinc-900"
                    title="Available for Opportunities"
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-zinc-100">
                        <span className="text-gradient-cyan">{PROFILE_DOSSIER.fullName}</span>
                      </h1>
                      <span className="text-xs text-zinc-500">(He/Him)</span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-[4px] bg-[#06b6d4]/10 text-[#06b6d4] border border-[#06b6d4]/20">
                        <CheckCircleIcon className="w-3 h-3 text-[#06b6d4]" />
                        Verified Web Developer
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300 leading-snug">
                      {PROFILE_DOSSIER.headline}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 pt-0.5">
                      <span className="flex items-center gap-1">
                        <MapPinIcon className="w-3 h-3 text-[#06b6d4]" />
                        {PROFILE_DOSSIER.location}
                      </span>
                      <span>•</span>
                      <a
                        href={`mailto:${PROFILE_DOSSIER.email}`}
                        className="flex items-center gap-1 hover:text-[#06b6d4] transition-colors"
                      >
                        <MailIcon className="w-3 h-3 text-[#06b6d4]" />
                        {PROFILE_DOSSIER.email}
                      </a>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <PhoneIcon className="w-3 h-3 text-[#06b6d4]" />
                        {PROFILE_DOSSIER.phone}
                      </span>
                    </div>
                  </div>

                  {/* Top Right Org / Education summary */}
                  <div className="text-xs space-y-1.5 text-zinc-600 dark:text-zinc-400 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <BriefcaseIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
                      <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                        Klizo Solutions (Frontend Developer)
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <GraduationCapIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
                      <span>University of Calcutta • B.Sc. Computer Science (2023)</span>
                    </div>
                  </div>
                </div>

                {/* Open to Work Banner */}
                <div className="mt-4 p-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3 flex-wrap">
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                      Open to Work • Full-Time, Freelance &amp; Contract Web Development
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      Roles: Web Developer, HTML / Frontend Developer, Full-Stack Developer, WordPress Developer
                    </div>
                  </div>
                  <Button href="/#contact" variant="primary">
                    Send Direct Inquiry →
                  </Button>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex items-center gap-2.5 mt-4 flex-wrap">
                  <Button href="/#contact" variant="primary">
                    Contact / Hire Me
                  </Button>

                  <Button href={`mailto:${PERSONAL_INFO.email}`} variant="outline">
                    <MailIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
                    <span>Email Directly</span>
                  </Button>

                  <Button
                    href={PROFILE_DOSSIER.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
                    <span>LinkedIn Profile</span>
                  </Button>

                  <Button variant="outline" onClick={handleDownloadCV}>
                    <DownloadIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
                    <span>Download CV (PDF)</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* 2. Professional Summary Card */}
            <div className="rounded-[4px] p-5 sm:p-7 realistic-card border border-zinc-200 dark:border-zinc-800 space-y-2">
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {PROFILE_DOSSIER.summary}
              </p>
            </div>

            {/* 3. Experience Section */}
            <div className="rounded-[4px] p-5 sm:p-7 realistic-card border border-zinc-200 dark:border-zinc-800 space-y-5">
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Professional Experience
              </h2>

              <div className="space-y-5">
                {EXPERIENCES.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className={`flex items-start gap-3.5 ${
                      idx !== 0 ? 'pt-5 border-t border-zinc-200 dark:border-zinc-800' : ''
                    }`}
                  >
                    <div className="w-10 h-10 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[#06b6d4] flex items-center justify-center shrink-0">
                      <BriefcaseIcon className="w-5 h-5" />
                    </div>

                    <div className="space-y-1.5 w-full">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                          {exp.role}
                        </h3>
                        <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-2 flex-wrap">
                          {exp.company && <span>{exp.company}</span>}
                          {exp.company && <span>•</span>}
                          <span className="text-[#06b6d4]">{exp.type}</span>
                        </div>
                        <div className="text-[11px] text-zinc-500 flex items-center gap-2 mt-0.5">
                          <span>{exp.period}</span>
                          <span>•</span>
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      <ul className="space-y-1 list-disc list-inside text-xs text-zinc-600 dark:text-zinc-300 pt-1">
                        {exp.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1 pt-1.5">
                        {exp.technologies.map((t, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Projects Section */}
            <div className="rounded-[4px] p-5 sm:p-7 realistic-card border border-zinc-200 dark:border-zinc-800 space-y-4">
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Delivered <span className="text-gradient-cyan">Projects</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PROJECTS.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-4 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#06b6d4]">
                        <span>{proj.category}</span>
                        <span>{proj.year}</span>
                      </div>
                      <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {proj.description}
                      </p>
                      {proj.techStack && proj.techStack.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {proj.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] font-mono px-1.5 py-0.5 rounded-[4px] bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#06b6d4] hover:underline pt-1"
                      >
                        <ExternalLinkIcon className="w-3 h-3" />
                        <span>{proj.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Technical & Professional Skills */}
            <div className="rounded-[4px] p-5 sm:p-7 realistic-card border border-zinc-200 dark:border-zinc-800 space-y-4">
              <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                Technical &amp; Professional Skills
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {SKILL_CATEGORIES.map((cat) => (
                  <div
                    key={cat.category}
                    className="p-3.5 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2"
                  >
                    <h3 className="text-xs font-bold text-[#06b6d4] uppercase tracking-wider">
                      {cat.category}
                    </h3>
                    <ul className="space-y-1.5">
                      {cat.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="flex items-center gap-1.5 text-xs text-zinc-700 dark:text-zinc-300"
                        >
                          <CheckIcon className="w-3 h-3 text-[#06b6d4] shrink-0" />
                          <span>{skill.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {PROFILE_DOSSIER.professionalSkills && (
                <div className="pt-2 space-y-2">
                  <h3 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
                    Professional Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {PROFILE_DOSSIER.professionalSkills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2.5 py-1 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2.5 pt-2">
                {PROFILE_DOSSIER.endorsements.map((end, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                        <span>{end.skill}</span>
                        <span className="text-[11px] px-1.5 py-0.2 rounded-[4px] bg-[#06b6d4]/10 text-[#06b6d4] font-mono border border-[#06b6d4]/30">
                          {end.count}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-500">{end.endorsersSummary}</p>
                    </div>
                    <div className="w-7 h-7 rounded-[4px] bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center justify-center shrink-0">
                      <ThumbsUpIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. Education, Additional Knowledge & Languages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Education */}
              <div className="rounded-[4px] p-5 sm:p-7 realistic-card border border-zinc-200 dark:border-zinc-800 space-y-3.5">
                <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <GraduationCapIcon className="w-4 h-4 text-[#06b6d4]" />
                  <span>Education</span>
                </h2>
                {PROFILE_DOSSIER.education.map((edu, idx) => (
                  <div key={idx} className="space-y-1">
                    <h3 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      {edu.institution}
                    </h3>
                    <p className="text-xs text-[#06b6d4] font-semibold">
                      {edu.degree}
                    </p>
                    <p className="text-[11px] text-zinc-500">Graduated: {edu.period}</p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 pt-1">{edu.details}</p>
                  </div>
                ))}

                {PROFILE_DOSSIER.languages && (
                  <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-1.5">
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                      <GlobeIcon className="w-3.5 h-3.5 text-[#06b6d4]" />
                      <span>Languages</span>
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {PROFILE_DOSSIER.languages.map((lang) => (
                        <span
                          key={lang}
                          className="text-xs px-2.5 py-0.5 rounded-[4px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Additional Knowledge */}
              <div className="rounded-[4px] p-5 sm:p-7 realistic-card border border-zinc-200 dark:border-zinc-800 space-y-3.5">
                <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                  Additional Knowledge
                </h2>
                {PROFILE_DOSSIER.additionalKnowledge && (
                  <ul className="space-y-2">
                    {PROFILE_DOSSIER.additionalKnowledge.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300"
                      >
                        <CheckCircleIcon className="w-3.5 h-3.5 text-[#06b6d4] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

          </div>
        )}

        {/* ============================================================== */}
        {/* VIEW 2: EXECUTIVE CV / DOCUMENT DOSSIER VIEW */}
        {/* ============================================================== */}
        {viewMode === 'document' && (
          <div className="bg-white dark:bg-zinc-900 p-8 sm:p-12 rounded-[4px] border border-zinc-300 dark:border-zinc-800 max-w-4xl mx-auto space-y-6 font-sans print:border-0 print:p-6 print:bg-white print:text-black">

            {/* Document Header */}
            <div className="border-b-2 border-[#06b6d4] pb-5 space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 print:text-black">
                  <span className="text-gradient-cyan print:text-black print:bg-none print:[-webkit-text-fill-color:initial]">
                    {PROFILE_DOSSIER.fullName.toUpperCase()}
                  </span>
                </h1>
                <span className="text-xs font-mono font-bold text-[#06b6d4]">
                  Kolkata, West Bengal, India
                </span>
              </div>
              <p className="text-sm font-semibold text-[#06b6d4]">
                {PROFILE_DOSSIER.headline}
              </p>

              {/* Contact meta strip */}
              <div className="flex items-center gap-x-3 gap-y-1 text-xs font-mono text-zinc-600 dark:text-zinc-400 flex-wrap pt-1.5">
                <span>{PROFILE_DOSSIER.phone}</span>
                <span>•</span>
                <a href={`mailto:${PROFILE_DOSSIER.email}`} className="hover:text-[#06b6d4]">
                  {PROFILE_DOSSIER.email}
                </a>
                <span>•</span>
                <a
                  href={PROFILE_DOSSIER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#06b6d4] break-all"
                >
                  linkedin.com/in/udayan-ghosh-b55687380
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#06b6d4]">
                Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed print:text-zinc-800">
                {PROFILE_DOSSIER.summary}
              </p>
            </div>

            {/* Technical Skills Matrix */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#06b6d4]">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                {SKILL_CATEGORIES.map((cat) => (
                  <div
                    key={cat.category}
                    className="p-3 rounded-[4px] bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700"
                  >
                    <span className="font-bold text-[#06b6d4] block mb-1">{cat.category}</span>
                    <ul className="space-y-0.5 text-zinc-600 dark:text-zinc-300">
                      {cat.skills.map((s) => (
                        <li key={s.name}>• {s.name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {PROFILE_DOSSIER.professionalSkills && (
                <div className="text-xs text-zinc-700 dark:text-zinc-300 pt-1">
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">
                    Professional Skills:{' '}
                  </span>
                  <span>{PROFILE_DOSSIER.professionalSkills.join(', ')}</span>
                </div>
              )}
            </div>

            {/* Professional Experience */}
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#06b6d4]">
                Professional Experience
              </h2>

              <div className="space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                      <span className="font-bold text-zinc-900 dark:text-zinc-100">
                        {exp.role}
                        {exp.company && (
                          <>
                            {' '}
                            | <span className="text-[#06b6d4] font-semibold">{exp.company}</span>
                          </>
                        )}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="list-disc list-inside text-xs text-zinc-700 dark:text-zinc-300 space-y-0.5">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#06b6d4]">
                Projects
              </h2>
              <div className="space-y-3">
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="text-xs space-y-1 border-l-2 border-[#06b6d4] pl-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-zinc-900 dark:text-zinc-100">
                        {proj.title}
                      </span>
                      {proj.techStack && (
                        <span className="font-mono text-[11px] text-[#06b6d4]">
                          Tech Stack: {proj.techStack.join(', ')}
                        </span>
                      )}
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {proj.description}
                    </p>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-[#06b6d4] hover:underline"
                      >
                        <span>{proj.liveUrl}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Education, Additional Knowledge & Languages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3.5 border-t border-zinc-200 dark:border-zinc-800">
              <div className="space-y-3">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-[#06b6d4] mb-1.5">
                    Education
                  </h2>
                  {PROFILE_DOSSIER.education.map((edu, idx) => (
                    <div key={idx} className="text-xs space-y-0.5">
                      <div className="font-bold text-zinc-900 dark:text-zinc-100">{edu.degree}</div>
                      <div className="text-zinc-600 dark:text-zinc-400">
                        {edu.institution} • {edu.period}
                      </div>
                    </div>
                  ))}
                </div>

                {PROFILE_DOSSIER.languages && (
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-widest text-[#06b6d4] mb-1">
                      Languages
                    </h2>
                    <div className="text-xs text-zinc-700 dark:text-zinc-300">
                      {PROFILE_DOSSIER.languages.join('  |  ')}
                    </div>
                  </div>
                )}
              </div>

              {PROFILE_DOSSIER.additionalKnowledge && (
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-[#06b6d4] mb-1.5">
                    Additional Knowledge
                  </h2>
                  <ul className="text-xs space-y-0.5 text-zinc-600 dark:text-zinc-300">
                    {PROFILE_DOSSIER.additionalKnowledge.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Document Footer Callout */}
            <div className="pt-5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 flex-wrap gap-2 print:hidden">
              <span>Curriculum Vitae • {PROFILE_DOSSIER.fullName}</span>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handlePrintCV}>
                  <span>Print CV</span>
                </Button>
                <Button variant="primary" onClick={handleDownloadCV}>
                  <DownloadIcon className="w-3.5 h-3.5" />
                  <span>Download Official CV (PDF)</span>
                </Button>
              </div>
            </div>

          </div>
        )}

      </main>

    </div>
  );
}
