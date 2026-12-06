'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { dedupeFaqs, FaqEntry } from '@/lib/faqs';
import { ABOUT_FOUNDER_FAQS, STATIC_ABOUT_FAQS } from '@/data/pageFaqs';

interface AboutClientProps {
  initialFaqs?: FaqEntry[];
  initialTeam?: any[];
}

export default function AboutClient({ initialFaqs, initialTeam }: AboutClientProps) {
  const [faqsList, setFaqsList] = useState<FaqEntry[]>(() =>
    dedupeFaqs(initialFaqs && initialFaqs.length > 0 ? initialFaqs : STATIC_ABOUT_FAQS)
  );
  const [teamList, setTeamList] = useState<any[]>(initialTeam || []);

  useEffect(() => {
    fetch('/api/faqs?page=%2Fabout')
      .then((res) => res.json())
      .then((json) => {
        if (json.faqs && json.faqs.length > 0 && (!initialFaqs || initialFaqs.length === 0)) {
          setFaqsList(dedupeFaqs(json.faqs));
        }
      })
      .catch(() => {});
  }, [initialFaqs]);

  useEffect(() => {
    if (initialTeam && initialTeam.length > 0) return;
    fetch(`/api/team?t=${Date.now()}`, {
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache',
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.team && Array.isArray(data.team)) {
          setTeamList(data.team);
        }
      })
      .catch(() => {});
  }, [initialTeam]);

  const dedupedFaqs = useMemo(() => dedupeFaqs(faqsList), [faqsList]);

  return (
    <div className="pg on" id="pg-about">
      <div className="hero">
        <div className="hero-bar"></div>
        <div className="h-tag"><div className="h-dot"></div>About Amplipath</div>
        <h1 className="h-h1 about-hero-h1">Built for businesses that demand connected, measurable growth.</h1>
        <p className="h-sub">
          Adebayo Ogungbemile founded Amplipath to bring marketing, technology and AI into the same conversation. Our team works with businesses worldwide on search, paid media, websites, apps and automation. On a project, that can mean the people attracting enquiries also help design what happens when a customer gets in touch.
        </p>
        <div className="h-btns">
          <Link href="/work" className="btn-out">Explore our client work</Link>
        </div>
      </div>

      <div className="s-white">
        <div className="sec-tag">OUR MISSION</div>
        <h2 className="sec-h2">Unifying marketing, technology and AI to amplify business growth.</h2>
        <div className="aln"></div>
        <p className="sec-sub" style={{ maxWidth: '700px' }}>Growth is strongest when strategy, customer acquisition, digital experiences, analytics and business operations support one another. We design integrated growth systems for startups, SMEs and established organizations across Africa and international markets.</p>
        <p className="sec-sub" style={{ maxWidth: '700px', marginTop: '16px' }}>From marketing campaigns and search visibility to websites, applications, analytics and AI automation, every solution is shaped around clear business priorities and measured against meaningful outcomes.</p>
        <div className="vals" style={{ marginTop: '36px' }}>
          <div className="val"><div className="v-icon">💡</div><div className="v-title">Think big</div><div className="v-desc">We go deep on every channel and every market. Surface-level strategies produce surface-level results. We are channel specialists — not generalists who dabble in everything and excel at nothing.</div></div>
          <div className="val"><div className="v-icon">🎯</div><div className="v-title">Own it</div><div className="v-desc">Full accountability for our clients&apos; results. Every campaign, every report, every recommendation — we own it completely. No excuses, no blaming external factors, no vanishing acts when results are slow.</div></div>
          <div className="val"><div className="v-icon">🚀</div><div className="v-title">Have fun</div><div className="v-desc">We combine data rigour with genuine creativity. Great marketing requires both. We bring energy and enthusiasm to every project — because we genuinely love building brands that people notice.</div></div>
        </div>
      </div>

      <div className="s-gray">
        <div className="sec-tag">BY THE NUMBERS</div>
        <h2 className="sec-h2">Global reach. Measurable impact.</h2>
        <div className="aln"></div>
        <div className="wstats">
          <div className="ws"><div className="ws-n">🌍</div><div className="ws-l">Global clients — every market</div></div>
          <div className="ws"><div className="ws-n">70+</div><div className="ws-l">Services delivered worldwide</div></div>
          <div className="ws"><div className="ws-n">10+</div><div className="ws-l">Years industry experience</div></div>
          <div className="ws"><div className="ws-n">Month-to-month</div><div className="ws-l">No lock-in contracts</div></div>
          <div className="ws"><div className="ws-n">Revenue-first</div><div className="ws-l">We measure client revenue impact</div></div>
          <div className="ws"><div className="ws-n">30+</div><div className="ws-l">Days to first results</div></div>
        </div>
      </div>

      <div className="s-white">
        <div className="sec-tag">FOUNDER &amp; STORY</div>
        <h2 className="sec-h2">Built from a belief that business growth should work as one connected system.</h2>
        <div className="aln"></div>
        <div className="about-founder-grid">
          <div className="about-founder-sidebar">
            <img
              src="/images/team/adebayo.png"
              alt="Adebayo Ogungbemile — Founder & CEO, Amplipath"
              className="about-founder-avatar"
            />
            <div className="about-founder-meta">
              <div className="about-founder-name">Adebayo Ogungbemile</div>
              <div className="about-founder-title">Founder &amp; CEO</div>
              <a
                href="https://www.linkedin.com/in/adebayo-ogungbemile/"
                target="_blank"
                rel="noopener"
                className="about-founder-linkedin"
              >
                <span>in</span> Connect on LinkedIn
              </a>
            </div>
          </div>
          <div className="about-founder-bio">
            <p>With 10 years of experience in marketing and business growth, <strong>Adebayo Ogungbemile</strong> founded Amplipath with a singular conviction: that world-class marketing, technology and intelligent systems should not be reserved for large enterprises with enterprise budgets.</p>
            <p>Throughout his career, Adebayo saw the same pattern repeat—startups and growing businesses forced to work with separate marketers, developers and technology providers, often resulting in disconnected strategies, inconsistent execution and limited accountability. He built Amplipath to bring these essential capabilities together through one integrated growth partner.</p>
            <p>Today, Amplipath works with businesses globally, bringing strategy and execution together across digital marketing, website and software development, mobile app development, search and analytics, AI automation and intelligent business systems. By integrating these capabilities into one coordinated growth system, we help businesses attract customers, strengthen their digital infrastructure, streamline operations and turn growth opportunities into measurable performance.</p>
            <div className="about-mv-grid">
              <div className="about-mv-card mission">
                <div className="about-mv-tag">Our Mission</div>
                <div className="about-mv-text">To amplify business growth by unifying marketing, technology and AI into integrated systems that turn potential into measurable performance.</div>
              </div>
              <div className="about-mv-card vision">
                <div className="about-mv-tag">Our Vision</div>
                <div className="about-mv-text">To become the global standard for integrated growth—where marketing, technology and AI work as one intelligent system.</div>
              </div>
            </div>

            {/* Founder & Agency Q&A placed with founder biography */}
            <div className="mt-8 space-y-3">
              {ABOUT_FOUNDER_FAQS.map((item, idx) => (
                <details key={idx} open={idx === 0} className="faq-item">
                  <summary className="faq-q">
                    <span>{item.q}</span>
                    <span className="faq-plus" aria-hidden="true"></span>
                  </summary>
                  <div className="faq-a">
                    <div className="faq-a-inner">{item.a}</div>
                  </div>
                </details>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-semibold">
              <Link href="/work" className="text-[#1A56DB] hover:underline">Client work →</Link>
              <span className="text-slate-300">•</span>
              <Link href="/contact" className="text-[#1A56DB] hover:underline">Contact Amplipath →</Link>
            </div>
          </div>
        </div>
      </div>

      {teamList.length > 0 && (
        <div className="s-dark">
          <div className="sec-tag wh">LEADERSHIP TEAM</div>
          <h2 className="sec-h2 wh">The specialists behind your growth.</h2>
          <div className="aln wh"></div>
          <p className="sec-sub wh" style={{ marginBottom: '24px' }}>Our leadership team brings together deep expertise across SEO and web development, mobile and AI systems, and automation.</p>

          <div className="lt-grid">
            {teamList.map((member, idx) => (
              <div key={idx} className="lt-card">
                <div className="lt-photo">
                  <img src={member.photoUrl || '/images/team/adebayo.png'} alt={member.name} />
                </div>
                <div className="lt-name">{member.name}</div>
                <div className="lt-role">{member.role}</div>
                {member.linkedinUrl && (
                  <a
                    className="lt-linkedin"
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                  >
                    <svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="s-white">
        <div className="sec-tag">GLOBAL OFFICES</div>
        <h2 className="sec-h2">Where in the world we work.</h2>
        <div className="aln"></div>
        <div className="about-office-grid">
          <div className="about-office-card">
            <div className="about-office-flag">🇳🇬</div>
            <div className="about-office-name">Nigeria — Africa Office</div>
            <div className="about-office-addr">7 Igele Maroko St, Opp Ayadi Junction,<br />Ondo, Ondo State</div>
            <a href="https://maps.google.com/?q=7+Igele+Maroko+St+Ondo+Ondo+State+Nigeria" target="_blank" rel="noopener" className="about-office-map">📍 View on map →</a>
          </div>
        </div>
      </div>

      {/* ══ ABOUT PAGE FAQS ══ */}
      <div className="s-gray" id="faq">
        <div className="sec-tag">FREQUENTLY ASKED QUESTIONS</div>
        <h2 className="sec-h2">Frequently asked questions about Amplipath.</h2>
        <div className="aln"></div>
        <p className="sec-sub">Learn how Amplipath works, what makes us different and what to expect when working with us.</p>

        <div className="faq-wrap">
          {dedupedFaqs.map((faq, idx) => (
            <details className="faq-item" key={idx} open={idx === 0}>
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
    </div>
  );
}
