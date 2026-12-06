'use client';
import React from 'react';
import Link from 'next/link';
import { IndustryDetail } from '@/data/industriesData';
import { useModal } from '@/components/ModalContext';
import { dedupeFaqs } from '@/lib/faqs';

interface IndustryPageProps {
  data: IndustryDetail;
  industryKey: string;
}

export default function IndustryPageTemplate({ data, industryKey }: IndustryPageProps) {
  const { openModal } = useModal();

  if (!data) {
    return <div className="p-20 text-center text-slate-600">Industry information not found.</div>;
  }

  const dedupedFaqs = dedupeFaqs(data.faqs || []);

  return (
    <div>
      {/* ══ HERO ══ */}
      <div className="hero">
        <div className="hero-bar"></div>
        <div className="h-tag">
          <div className="h-dot"></div>
          {data.emoji ? `${data.emoji} ` : ''}{data.eye}
        </div>
        <h1 className="h-h1" style={{ fontSize: '38px' }}>{data.h1}</h1>
        <p className="h-sub" style={{ whiteSpace: 'pre-line' }}>{data.sub}</p>
        <div className="h-btns">
          {data.primaryCta ? (
            <Link href={data.primaryCta.href} className="btn-fill">
              {data.primaryCta.label}
            </Link>
          ) : (
            <button className="btn-fill" onClick={() => openModal('rfp', industryKey)}>
              Get Started with {data.eye}
            </button>
          )}
          {data.secondaryCta === null ? null : data.secondaryCta ? (
            <Link href={data.secondaryCta.href} className="btn-out">
              {data.secondaryCta.label}
            </Link>
          ) : (
            <button className="btn-out" onClick={() => openModal('lead', industryKey)}>
              Discuss Strategy
            </button>
          )}
        </div>
      </div>

      {/* ══ FEATURED PROJECT / ILLUSTRATIVE EXAMPLE (WHEN PRESENT) ══ */}
      {data.featuredProject && (
        <div className="s-gray" style={{ paddingTop: '36px', paddingBottom: '36px', borderBottom: '1px solid var(--border)' }}>
          <div className="max-w-4xl bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A56DB] mb-1">
                {data.featuredProject.tag}
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-1">{data.featuredProject.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed m-0">{data.featuredProject.summary}</p>
            </div>
            {data.featuredProject.linkHref && data.featuredProject.linkLabel && (
              <Link
                href={data.featuredProject.linkHref}
                className="btn-out whitespace-nowrap shrink-0 text-xs font-bold"
              >
                {data.featuredProject.linkLabel} →
              </Link>
            )}
          </div>
        </div>
      )}

      {/* ══ THE CHALLENGE ══ */}
      {data.problems && data.problems.length > 0 && (
        <div className="s-white">
          <div className="sec-tag">THE CHALLENGE</div>
          <h2 className="sec-h2">{data.challengeHeading || 'Where Most Industry Marketing Fails'}</h2>
          <div className="aln"></div>
          {data.challengeIntro && (
            <p style={{ fontSize: '14.5px', color: '#475569', lineHeight: 1.75, maxWidth: '760px', marginBottom: '20px' }}>
              {data.challengeIntro}
            </p>
          )}
          <div className="problem-grid flex flex-col gap-3 max-w-3xl">
            {data.problems.map((p, idx) => (
              <div key={idx} className="problem-item flex items-start gap-3 p-3 bg-red-50/50 border border-red-100 rounded-lg text-slate-700 text-sm">
                <span className="w-5 h-5 bg-red-100 text-red-600 font-bold rounded-full flex items-center justify-center flex-shrink-0 text-xs">!</span>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ WHAT WE BUILD ══ */}
      {data.buildAssets && data.buildAssets.length > 0 && (
        <div className="s-gray">
          <div className="sec-tag">WHAT WE BUILD</div>
          <h2 className="sec-h2">{data.whatWeBuildHeading || 'Marketing and Technology, Built Together.'}</h2>
          <div className="aln"></div>
          {data.buildIntro && (
            <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.7, maxWidth: '760px', marginBottom: '16px' }}>
              {data.buildIntro}
            </p>
          )}
          <div className="deliv-grid grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl">
            {data.buildAssets.map((a, idx) => (
              <div key={idx} className="deliv-item flex items-start gap-2.5 p-3.5 bg-white border border-slate-200 rounded-lg text-slate-800 text-sm font-medium">
                <span className="text-green-600 font-bold">✓</span>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ BUYER JOURNEY / FUNNEL ══ */}
      {data.funnel && data.funnel.length > 0 && (
        <div className="s-white">
          <div className="sec-tag">BUYER JOURNEY</div>
          <h2 className="sec-h2">{data.journeyHeading || 'How a Prospect Moves from Discovery to Conversion'}</h2>
          <div className="aln"></div>
          <div className="funnel-flow flex flex-wrap items-center gap-4 mt-6">
            {data.funnel.map((step, idx) => (
              <React.Fragment key={idx}>
                <div className="funnel-step flex items-center gap-3 bg-slate-50 border border-slate-200 p-4 rounded-xl flex-1 min-w-[200px]">
                  <div className="funnel-step-n w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center flex-shrink-0 text-sm">
                    {idx + 1}
                  </div>
                  <div className="funnel-step-t text-sm font-semibold text-slate-800">
                    {step}
                  </div>
                </div>
                {idx < data.funnel.length - 1 && (
                  <div className="hidden lg:block text-slate-400 font-bold text-lg">→</div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* ══ TECHNOLOGY STACK ══ */}
      {data.techStack && data.techStack.length > 0 && (
        <div className="s-gray">
          <div className="sec-tag">TECHNOLOGY STACK</div>
          <h2 className="sec-h2">The Platforms and Tools Behind the System</h2>
          <div className="aln"></div>
          <div className="attr-wrap">
            {data.techStack.map((tech, idx) => (
              <div key={idx} className="attr-card">
                <div className="attr-label">{tech.l}</div>
                <div className="attr-chips flex flex-wrap gap-2 mt-2">
                  {tech.it.map((it, i) => (
                    <span key={i} className="attr-chip bg-white border border-slate-200 px-3 py-1 rounded text-xs text-slate-700 font-medium">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ KPIS WE TRACK ══ */}
      {data.kpis && data.kpis.length > 0 && (
        <div className="s-white">
          <div className="sec-tag">KPIS WE TRACK</div>
          <h2 className="sec-h2">Measurable Outcomes, Reported Transparently</h2>
          <div className="aln"></div>
          <div className="attr-card max-w-3xl">
            <div className="attr-chips flex flex-wrap gap-2">
              {data.kpis.map((kpi, idx) => (
                <span key={idx} className="attr-chip bg-slate-100 text-blue-700 font-semibold px-3 py-1.5 rounded-md border border-slate-200 text-xs">
                  📈 {kpi}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══ FREQUENTLY ASKED QUESTIONS ══ */}
      {dedupedFaqs && dedupedFaqs.length > 0 && (
        <div className="s-gray" id="faq">
          <div className="sec-tag">FREQUENTLY ASKED QUESTIONS</div>
          <h2 className="sec-h2">Common Questions About {data.eye}</h2>
          <div className="aln"></div>
          <div className="faq-wrap">
            {dedupedFaqs.map((faq, idx) => (
              <details key={idx} open={idx === 0} className="faq-item">
                <summary className="faq-q">
                  <span>{faq.q}</span>
                  <span className="faq-plus" aria-hidden="true"></span>
                </summary>
                <div className="faq-a">
                  <div className="faq-a-inner">{faq.a}</div>
                </div>
              </details>
            ))}
          </div>
        </div>
      )}

      {/* ══ RELATED LINKS ══ */}
      {data.relatedLinks && data.relatedLinks.length > 0 && (
        <div className="s-white" style={{ paddingTop: '36px', paddingBottom: '36px', borderTop: '1px solid var(--border)' }}>
          <div className="sec-tag">RELATED SERVICES &amp; WORK</div>
          <div className="flex flex-wrap gap-3 mt-3">
            {data.relatedLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 hover:border-[#1A56DB] hover:text-[#1A56DB] transition-colors no-underline"
              >
                <span>{link.label}</span>
                <span>→</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
