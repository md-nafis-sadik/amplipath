'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useModal } from '@/components/ModalContext';
import { dedupeFaqs, FaqEntry } from '@/lib/faqs';
import { HOME_SERVICE_QA, STATIC_HOMEPAGE_FAQS } from '@/data/pageFaqs';

export default function HomePageClient({ initialFaqs }: { initialFaqs?: FaqEntry[] }) {
  const { openModal } = useModal();
  const [faqsList, setFaqsList] = useState<FaqEntry[]>(() =>
    dedupeFaqs(initialFaqs && initialFaqs.length > 0 ? initialFaqs : STATIC_HOMEPAGE_FAQS)
  );

  useEffect(() => {
    fetch('/api/faqs?page=%2F')
      .then((res) => res.json())
      .then((json) => {
        if (json.faqs && json.faqs.length > 0 && (!initialFaqs || initialFaqs.length === 0)) {
          setFaqsList(dedupeFaqs(json.faqs));
        }
      })
      .catch(() => {});
  }, [initialFaqs]);

  const dedupedFaqs = useMemo(() => dedupeFaqs(faqsList), [faqsList]);

  return (
    <div className="pg on" id="pg-home">
      {/*  HERO — High commercial intent, CRO-optimized  */}
<div className="hero">
  <div className="hero-bar"></div>
  <div className="hero-grid">
    <div className="hero-copy">
      <div className="h-tag"><div className="h-dot"></div>Marketing, technology and AI</div>
      <h1 className="h-h1">Digital marketing, web development and AI agency <em>70+ services</em> one team.</h1>
      <p className="h-sub">Amplipath helps businesses attract customers through SEO, AI search visibility and paid advertising. We also build the websites and mobile apps where those customers book, buy or enquire. When a new lead needs follow-up, we can connect the form to your CRM and route the enquiry to the right person. Our work spans ecommerce, SaaS, legal, healthcare and seven other sectors.</p>
      <div className="h-btns">
        <button className="btn-fill" onClick={() => openModal('rfp')}>Work With Us</button>
        <Link href="/work" className="btn-out">See client case studies</Link>
      </div>
    </div>
    <div className="hero-media">
      <video
        className="hero-video"
        src="/amplipath-homepage-animation.mp4"
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        style={{ pointerEvents: 'none' }}
        aria-label="Amplipath homepage animation"
      />
    </div>
  </div>
  <div className="p-logo-strip">
    <span className="p-logo-lbl">Certified Partner</span>
    <div className="p-logo-item"><svg viewBox="0 0 24 24"><path fill="#0668E1" d="M6.92 3C3.96 3 1.5 6.5 1.5 11.5c0 3.16 1.13 5.42 2.7 6.93.5.48 1.06.86 1.65 1.13l1.1-3.65c-.45-.4-.85-1.04-1.1-1.92-.2-.7-.3-1.46-.3-2.24 0-3.13 1.46-5.4 3.05-5.4.84 0 1.5.5 2.1 1.45.3.47.55 1 .76 1.55l-1.42 4.6c-.16.5-.3 1.08-.3 1.5 0 .9.5 1.45 1.3 1.45 1.1 0 2.04-1.2 2.6-3.05l1.42-4.6c.2-.66.46-1.27.78-1.78.62-1 1.3-1.5 2.13-1.5 1.6 0 2.9 2.27 2.9 5.4 0 3.6-1.6 6.4-3.7 6.4-.6 0-1.1-.2-1.5-.55l-1.05 3.5c.8.4 1.7.6 2.65.6 4 0 6.85-3.85 6.85-9.55C22.5 6.85 19.4 3 16.05 3c-1.85 0-3.4 1-4.6 2.55C10.3 4 8.75 3 6.92 3z"/></svg><span className="p-logo-text"><b>Meta</b> Business Partner</span></div>
    <div className="p-logo-item"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="9" height="9" fill="#F25022"/><rect x="13" y="2" width="9" height="9" fill="#7FBA00"/><rect x="2" y="13" width="9" height="9" fill="#00A4EF"/><rect x="13" y="13" width="9" height="9" fill="#FFB900"/></svg><span className="p-logo-text"><b>Microsoft</b> Ads Select Partner</span></div>
    <div className="p-logo-item"><svg viewBox="0 0 24 24"><path fill="#000000" d="M16.6 5.82c-.7-.77-1.1-1.76-1.1-2.82h-3.1v13.06c0 1.55-1.26 2.8-2.8 2.8-1.55 0-2.8-1.25-2.8-2.8 0-1.54 1.25-2.8 2.8-2.8.3 0 .58.05.85.13V10.2c-.27-.04-.56-.06-.85-.06-3.24 0-5.86 2.63-5.86 5.87s2.62 5.86 5.86 5.86 5.86-2.62 5.86-5.86V9.4a8.3 8.3 0 0 0 4.78 1.53V7.83a4.85 4.85 0 0 1-3.64-2.01z"/></svg><span className="p-logo-text"><b>TikTok</b> Marketing Partner</span></div>
  </div>
</div>

{/*  STATS STRIP  */}
<div className="stats-strip">
  <div className="stat-box"><div className="stat-n">🌍</div><div className="stat-l">Global clients — every market</div></div>
  <div className="stat-box"><div className="stat-n">70+</div><div className="stat-l">Services offered</div></div>
  <div className="stat-box"><div className="stat-n">🔒</div><div className="stat-l">No Lock-In Contracts</div></div>
  <div className="stat-box"><div className="stat-n">13</div><div className="stat-l">Tech &amp; AI Services: Websites, Apps, Chatbots &amp; AI Systems</div></div>
</div>

{/*  Internal linking hub - Section 1.3  */}
<div className="explore-hub" style={{"background":"var(--acl)","borderTop":"1px solid #c7d7f9","borderBottom":"1px solid #c7d7f9","padding":"16px 40px"}}>
  <div style={{"display":"flex","alignItems":"center","gap":"12px","flexWrap":"wrap","justifyContent":"center"}}>
    <span style={{"fontSize":"11px","fontWeight":"700","color":"var(--ac)","textTransform":"uppercase","letterSpacing":".1em","whiteSpace":"nowrap"}}>Explore services:</span>
    <Link href="/services/search-seo" style={{"fontSize":"12px","color":"var(--ac)","background":"#fff","border":"1.5px solid var(--ac)","borderRadius":"20px","padding":"5px 14px","fontWeight":"600","whiteSpace":"nowrap","textDecoration":"none"}}>🔍 Search & SEO</Link>
    <Link href="/services/paid-ads" style={{"fontSize":"12px","color":"#7C3AED","background":"#fff","border":"1.5px solid #7C3AED","borderRadius":"20px","padding":"5px 14px","fontWeight":"600","whiteSpace":"nowrap","textDecoration":"none"}}>💰 Paid Media</Link>
    <Link href="/services/social-media" style={{"fontSize":"12px","color":"#0284c7","background":"#fff","border":"1.5px solid #0284c7","borderRadius":"20px","padding":"5px 14px","fontWeight":"600","whiteSpace":"nowrap","textDecoration":"none"}}>📱 Social Media</Link>
    <Link href="/services/content-strategy" style={{"fontSize":"12px","color":"#15803d","background":"#fff","border":"1.5px solid #15803d","borderRadius":"20px","padding":"5px 14px","fontWeight":"600","whiteSpace":"nowrap","textDecoration":"none"}}>✍️ Content & PR</Link>
    <Link href="/services/web-development" style={{"fontSize":"12px","color":"#0f172a","background":"#fff","border":"1.5px solid #0f172a","borderRadius":"20px","padding":"5px 14px","fontWeight":"600","whiteSpace":"nowrap","textDecoration":"none"}}>💻 Web & Tech</Link>
    <Link href="/services/niche-services" style={{"fontSize":"12px","color":"#b91c1c","background":"#fff","border":"1.5px solid #b91c1c","borderRadius":"20px","padding":"5px 14px","fontWeight":"600","whiteSpace":"nowrap","textDecoration":"none"}}>🎮 Niche & Growth</Link>
    <Link href="/services/africa" style={{"fontSize":"12px","color":"#15803d","background":"#fff","border":"1.5px solid #166534","borderRadius":"20px","padding":"5px 14px","fontWeight":"600","whiteSpace":"nowrap","textDecoration":"none"}}>🌍 Africa Market</Link>
    <Link href="/ai" style={{"fontSize":"12px","color":"#d97706","background":"#fff","border":"1.5px solid #d97706","borderRadius":"20px","padding":"5px 14px","fontWeight":"600","whiteSpace":"nowrap","textDecoration":"none"}}>🤖 AI & Tech</Link>
  </div>
</div>

{/*  SERVICES OVERVIEW — Commercial intent keywords woven in  */}
<div className="s-white">
  <div className="sec-tag">OUR MARKETING &amp; TECHNOLOGY SERVICES</div>
  <h2 className="sec-h2">Choose the service your business needs</h2>
  <div className="aln"></div>
  <p className="sec-sub" style={{"marginBottom":"32px"}}>If customers struggle to find you, start with SEO, AI search optimisation (GEO and AEO) or paid media. If they visit and leave, start with your website or store. If enquiries stall after the first contact, we can connect your forms, CRM and follow-up. If you need the software itself built, we do that too.</p>
  <div className="sg">
    <Link href="/services/search-seo" className="scard"><div className="sc-ico">🔍</div><div className="sc-n">SEO Services</div><div className="sc-d">Rank higher on Google and Bing. On-page, off-page and technical SEO strategies that deliver first-page rankings and sustainable organic traffic growth.</div><div className="sc-more">Learn more →</div></Link>
    <Link href="/services/ai-marketing" className="scard"><div className="sc-ico">🤖</div><div className="sc-n">GEO / AEO — AI Search</div><div className="sc-d">Get your brand cited in ChatGPT, Gemini and Google AI Overviews. The fastest-growing traffic source in 2026 — most agencies don't offer this yet.</div><div className="sc-more">Learn more →</div></Link>
    <Link href="/services/paid-ads" className="scard"><div className="sc-ico">📣</div><div className="sc-n">Paid Advertising (PPC)</div><div className="sc-d">Google Ads, Meta, TikTok, YouTube — full-funnel paid campaigns managed by certified specialists with transparent ROI reporting every month.</div><div className="sc-more">Learn more →</div></Link>
    <Link href="/services/niche-services" className="scard"><div className="sc-ico">🎮</div><div className="sc-n">Game & Course Marketing</div><div className="sc-d">Steam wishlist campaigns, mobile app growth, Udemy instructor marketing — niche expertise that specialist agencies charge 3x more for.</div><div className="sc-more">Learn more →</div></Link>
    <Link href="/services/africa" className="scard"><div className="sc-ico">🌍</div><div className="sc-n">Africa Market Services</div><div className="sc-d">The only global agency with dedicated African market expertise. Real local data for 15 countries. WhatsApp marketing, Jumia SEO and pan-African campaigns.</div><div className="sc-more">Learn more →</div></Link>
    <Link href="/services/web-development" className="scard"><div className="sc-ico">💻</div><div className="sc-n">Web & AI Development</div><div className="sc-d">Business websites, e-commerce stores, AI chatbots and mobile apps. Built to convert, load fast and rank well from day one.</div><div className="sc-more">Learn more →</div></Link>
  </div>
  <div style={{"marginTop":"24px","textAlign":"center"}}>
    <Link href="/services" className="btn-out">View all 70+ services →</Link>
  </div>

  {/* New Q&A block below service routes */}
  <div className="mt-10 p-6 rounded-xl border border-slate-200 bg-slate-50 max-w-4xl">
    <h3 className="text-base font-bold text-slate-900 mb-2">{HOME_SERVICE_QA.q}</h3>
    <p className="text-sm text-slate-600 leading-relaxed mb-3">{HOME_SERVICE_QA.a}</p>
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
      <a href="#faq-website-seo" className="text-[#1A56DB] hover:underline">See website &amp; SEO FAQ ↓</a>
      <span className="text-slate-300">•</span>
      <Link href="/services/search-seo" className="text-slate-700 hover:text-[#1A56DB] hover:underline">Search services</Link>
      <span className="text-slate-300">•</span>
      <Link href="/services/webdev" className="text-slate-700 hover:text-[#1A56DB] hover:underline">Web development</Link>
      <span className="text-slate-300">•</span>
      <Link href="/work/amber" className="text-slate-700 hover:text-[#1A56DB] hover:underline">Amber’s Eternal</Link>
    </div>
  </div>
</div>

{/*  WHY CHOOSE US — Competitor gap analysis implemented  */}
<div className="s-gray">
  <div className="sec-tag">WHY AMPLIPATH — MARKETING &amp; TECHNOLOGY</div>
  <h2 className="sec-h2">One agency for strategy, traffic and the technology that converts it.</h2>
  <div className="aln"></div>
  <div className="why-grid">
    <div className="why-card">
      <div className="why-ico">🎯</div>
      <div className="why-title">Specialists, not generalists</div>
      <div className="why-desc">Unlike large agencies that assign junior staff to your account, every Amplipath campaign is managed by a senior specialist with 5+ years of experience in your specific channel and industry.</div>
    </div>
    <div className="why-card">
      <div className="why-ico">🤖</div>
      <div className="why-title">GEO/AEO — first movers</div>
      <div className="why-desc">We are one of the only agencies globally offering structured Generative Engine Optimization and Answer Engine Optimization — getting your brand cited in ChatGPT, Gemini and Perplexity answers.</div>
    </div>
    <div className="why-card">
      <div className="why-ico">🌍</div>
      <div className="why-title">Africa expertise no one else has</div>
      <div className="why-desc">While competitors ignore Africa, we've built dedicated infrastructure, real local keyword data and specialist teams for 15 African markets — a $4.2B digital ad market growing at 67% annually.</div>
    </div>
    <div className="why-card">
      <div className="why-ico">⚙️</div>
      <div className="why-title">One team for strategy and build</div>
      <div className="why-desc">Most marketing agencies outsource development — and most developers don't run campaigns. We do both, in-house, so your website, app or AI chatbot is built by the same team that knows exactly what your marketing needs it to do.</div>
    </div>
    <div className="why-card">
      <div className="why-ico">🔒</div>
      <div className="why-title">No lock-in contracts</div>
      <div className="why-desc">We don't hide behind 12-month lock-ins. Month-to-month engagements available for all services. We earn your business every month through results, not contracts.</div>
    </div>
    <div className="why-card">
      <div className="why-ico">⚡</div>
      <div className="why-title">Results within 30 days</div>
      <div className="why-desc">Our 30-day rapid growth framework delivers measurable improvements in traffic, leads and conversions within the first month — not the first year.</div>
    </div>
  </div>
</div>


{/*  TECHNOLOGY SYSTEM SECTION  */}
<div className="s-gray">
  <div className="sec-tag">DIGITAL MARKETING + TECHNOLOGY — IN-HOUSE</div>
  <h2 className="sec-h2">Marketing performs better when the right digital systems are built behind it.</h2>
  <div className="aln"></div>
  <p className="sec-sub" style={{"marginBottom":"36px"}}>A campaign is only as strong as the system it sends traffic into. That's why Amplipath also builds the websites, ecommerce stores, mobile apps, landing pages, AI chatbots, automations, dashboards and integrations that help businesses capture, qualify and convert demand.</p>
  <div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(240px,1fr))","gap":"18px"}}>
    <div style={{"background":"#fff","borderRadius":"12px","padding":"22px 24px","border":"1.5px solid var(--border)"}}>
      <div style={{"fontSize":"24px","marginBottom":"10px"}}>🌐</div>
      <div style={{"fontWeight":"700","color":"#0f172a","marginBottom":"6px","fontSize":"15px"}}>Websites &amp; Landing Pages</div>
      <div style={{"fontSize":"13px","color":"#64748b","lineHeight":"1.7"}}>Conversion-focused websites, landing pages and service pages built for SEO, speed, tracking and lead generation. React, Next.js, WordPress &amp; custom builds.</div>
    </div>
    <div style={{"background":"#fff","borderRadius":"12px","padding":"22px 24px","border":"1.5px solid var(--border)"}}>
      <div style={{"fontSize":"24px","marginBottom":"10px"}}>🛒</div>
      <div style={{"fontWeight":"700","color":"#0f172a","marginBottom":"6px","fontSize":"15px"}}>E-Commerce &amp; Payment Systems</div>
      <div style={{"fontSize":"13px","color":"#64748b","lineHeight":"1.7"}}>Shopify, WooCommerce and custom builds with product pages, checkout optimization, abandoned cart flows and analytics dashboards.</div>
    </div>
    <div style={{"background":"#fff","borderRadius":"12px","padding":"22px 24px","border":"1.5px solid var(--border)"}}>
      <div style={{"fontSize":"24px","marginBottom":"10px"}}>📱</div>
      <div style={{"fontWeight":"700","color":"#0f172a","marginBottom":"6px","fontSize":"15px"}}>Mobile Apps &amp; Custom Platforms</div>
      <div style={{"fontSize":"13px","color":"#64748b","lineHeight":"1.7"}}>Android, iOS, Flutter and React Native app development for businesses, startups, marketplaces, booking systems and digital products.</div>
    </div>
    <div style={{"background":"#fff","borderRadius":"12px","padding":"22px 24px","border":"1.5px solid var(--border)"}}>
      <div style={{"fontSize":"24px","marginBottom":"10px"}}>🤖</div>
      <div style={{"fontWeight":"700","color":"#0f172a","marginBottom":"6px","fontSize":"15px"}}>AI Chatbots &amp; Automation</div>
      <div style={{"fontSize":"13px","color":"#64748b","lineHeight":"1.7"}}>AI chatbots, lead qualification systems, automated follow-up, AI agents, CRM workflows and support automation. Powered by OpenAI, Claude and Gemini APIs.</div>
    </div>
    <div style={{"background":"#fff","borderRadius":"12px","padding":"22px 24px","border":"1.5px solid var(--border)"}}>
      <div style={{"fontSize":"24px","marginBottom":"10px"}}>📊</div>
      <div style={{"fontWeight":"700","color":"#0f172a","marginBottom":"6px","fontSize":"15px"}}>Analytics &amp; Conversion Tracking</div>
      <div style={{"fontSize":"13px","color":"#64748b","lineHeight":"1.7"}}>GA4, Tag Manager, Meta Pixel, TikTok Pixel, CRM dashboards, call tracking, event tracking and performance reports tied to real business outcomes.</div>
    </div>
  </div>
</div>

{/* ══ COMPARISON TABLE — Amplipath vs The Alternatives (Redesigned) ══ */}
<div className="s-gray" id="why-amplipath">
  <div className="sec-tag">THE AMPLIPATH ADVANTAGE</div>
  <h2 className="sec-h2">Marketing agency. Technology company. One team.</h2>
  <div className="aln"></div>
  <p className="sec-sub" style={{ marginBottom: '32px' }}>
    See how Amplipath compares to traditional agencies, fragmented freelancers, and expensive in-house teams — including the custom AI and engineering infrastructure most agencies simply cannot build.
  </p>

  {/* Outer Card Wrapper */}
  <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl shadow-slate-900/5 overflow-hidden">
    <div className="overflow-x-auto no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <table className="w-full border-collapse text-left min-w-[780px]">
        <thead>
          <tr className="border-b border-slate-200">
            {/* Criteria Column Header */}
            <th className="p-4 sm:p-5 bg-slate-900 text-slate-300 font-bold text-xs uppercase tracking-wider w-[28%]">
              <span className="block text-[11px] text-slate-400 font-medium normal-case tracking-normal mb-0.5">Evaluation Metric</span>
              What Your Business Needs
            </th>

            {/* Amplipath Hero Column Header */}
            <th className="p-4 sm:p-5 bg-gradient-to-b from-[#1A56DB] to-[#1242aa] text-white text-center w-[22%] relative border-x-2 border-blue-600 shadow-md">
              <div className="inline-block bg-white/20 text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-wider mb-1.5">
                ★ Standard Choice
              </div>
              <div className="text-base font-extrabold text-white tracking-tight flex items-center justify-center gap-1">
                Ampli<span className="text-blue-200">path</span>
              </div>
              <span className="block text-[11px] text-blue-100 font-normal mt-0.5">Strategy + Tech + AI</span>
            </th>

            {/* Large Agency Header */}
            <th className="p-4 sm:p-5 bg-slate-900 text-slate-300 text-center w-[16%]">
              <div className="text-sm font-bold text-white">Large Agency</div>
              <span className="block text-[11px] text-slate-400 font-normal mt-0.5">High overhead &amp; silos</span>
            </th>

            {/* Freelancer Header */}
            <th className="p-4 sm:p-5 bg-slate-900 text-slate-300 text-center w-[17%]">
              <div className="text-sm font-bold text-white">Freelancers</div>
              <span className="block text-[11px] text-slate-400 font-normal mt-0.5">Single-skill capacity</span>
            </th>

            {/* In-House Header */}
            <th className="p-4 sm:p-5 bg-slate-900 text-slate-300 text-center w-[17%]">
              <div className="text-sm font-bold text-white">In-House Team</div>
              <span className="block text-[11px] text-slate-400 font-normal mt-0.5">Recruiting &amp; overhead</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
          {/* Row 1 */}
          <tr className="hover:bg-slate-50/70 transition-colors">
            <td className="p-4 sm:p-5 font-semibold text-slate-900">
              <div className="text-slate-900 font-bold">Senior specialist on your account</div>
              <div className="text-[11px] text-slate-500 font-normal mt-0.5">Direct strategists without junior middlemen</div>
            </td>
            <td className="p-4 sm:p-5 bg-blue-50/50 border-x-2 border-blue-600/30 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Always
              </span>
              <span className="block text-[10px] text-slate-500 mt-1 font-medium">Day 1 senior lead</span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Junior staff typical
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-medium border border-amber-200/60">
                ~ 1 person only
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium border border-slate-200">
                ~ Depends on hire
              </span>
            </td>
          </tr>

          {/* Row 2 */}
          <tr className="bg-slate-50/40 hover:bg-slate-50 transition-colors">
            <td className="p-4 sm:p-5 font-semibold text-slate-900">
              <div className="text-slate-900 font-bold">GEO / AEO — AI Search Optimization</div>
              <div className="text-[11px] text-slate-500 font-normal mt-0.5">ChatGPT, Perplexity &amp; Gemini visibility</div>
            </td>
            <td className="p-4 sm:p-5 bg-blue-50/50 border-x-2 border-blue-600/30 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Core Service
              </span>
              <span className="block text-[10px] text-slate-500 mt-1 font-medium">Early market pioneer</span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Rarely offered
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Very rare
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Hard to build
              </span>
            </td>
          </tr>

          {/* Row 3 */}
          <tr className="hover:bg-slate-50/70 transition-colors">
            <td className="p-4 sm:p-5 font-semibold text-slate-900">
              <div className="text-slate-900 font-bold">Africa &amp; Emerging Market Depth</div>
              <div className="text-[11px] text-slate-500 font-normal mt-0.5">Local data, WhatsApp funnels &amp; telco payments</div>
            </td>
            <td className="p-4 sm:p-5 bg-blue-50/50 border-x-2 border-blue-600/30 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                15+ Countries
              </span>
              <span className="block text-[10px] text-slate-500 mt-1 font-medium">Deep regional intelligence</span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Generic coverage
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Very rare
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Not scalable
              </span>
            </td>
          </tr>

          {/* Row 4 */}
          <tr className="bg-slate-50/40 hover:bg-slate-50 transition-colors">
            <td className="p-4 sm:p-5 font-semibold text-slate-900">
              <div className="text-slate-900 font-bold">No long-term lock-in contracts</div>
              <div className="text-[11px] text-slate-500 font-normal mt-0.5">Flexibility backed by month-to-month results</div>
            </td>
            <td className="p-4 sm:p-5 bg-blue-50/50 border-x-2 border-blue-600/30 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Month-to-Month
              </span>
              <span className="block text-[10px] text-slate-500 mt-1 font-medium">Earned trust every 30 days</span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ 6–12 mo. lock-in
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-medium border border-emerald-200/60">
                ✓ Flexible
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Employment contracts
              </span>
            </td>
          </tr>

          {/* Row 5 */}
          <tr className="hover:bg-slate-50/70 transition-colors">
            <td className="p-4 sm:p-5 font-semibold text-slate-900">
              <div className="text-slate-900 font-bold">70+ integrated services under one roof</div>
              <div className="text-[11px] text-slate-500 font-normal mt-0.5">Marketing, technology, AI &amp; creative unified</div>
            </td>
            <td className="p-4 sm:p-5 bg-blue-50/50 border-x-2 border-blue-600/30 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Full-Service
              </span>
              <span className="block text-[10px] text-slate-500 mt-1 font-medium">Zero vendor fragmentation</span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-medium border border-amber-200/60">
                ~ Limited scope
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ 1–3 skills only
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Costly to staff all
              </span>
            </td>
          </tr>

          {/* Row 6 */}
          <tr className="bg-slate-50/40 hover:bg-slate-50 transition-colors">
            <td className="p-4 sm:p-5 font-semibold text-slate-900">
              <div className="text-slate-900 font-bold">Niche verticals (Gaming, Courses, Music)</div>
              <div className="text-[11px] text-slate-500 font-normal mt-0.5">Steam launch, Udemy growth, Spotify streaming</div>
            </td>
            <td className="p-4 sm:p-5 bg-blue-50/50 border-x-2 border-blue-600/30 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Specialist Squads
              </span>
              <span className="block text-[10px] text-slate-500 mt-1 font-medium">Domain-specific playbooks</span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Not offered
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-medium border border-amber-200/60">
                ~ Rare specialists
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Not feasible
              </span>
            </td>
          </tr>

          {/* Row 7 */}
          <tr className="hover:bg-slate-50/70 transition-colors">
            <td className="p-4 sm:p-5 font-semibold text-slate-900">
              <div className="text-slate-900 font-bold">Revenue-tied reporting &amp; live dashboards</div>
              <div className="text-[11px] text-slate-500 font-normal mt-0.5">Pipeline &amp; real business revenue, not vanity clicks</div>
            </td>
            <td className="p-4 sm:p-5 bg-blue-50/50 border-x-2 border-blue-600/30 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Always
              </span>
              <span className="block text-[10px] text-slate-500 mt-1 font-medium">Real-time revenue attribution</span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-medium border border-amber-200/60">
                ~ Vanity metrics
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-medium border border-amber-200/60">
                ~ Varies
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-medium border border-amber-200/60">
                ~ Siloed tools
              </span>
            </td>
          </tr>

          {/* Row 8 */}
          <tr className="bg-slate-50/40 hover:bg-slate-50 transition-colors">
            <td className="p-4 sm:p-5 font-semibold text-slate-900">
              <div className="text-slate-900 font-bold">Measurable results within 30–90 days</div>
              <div className="text-[11px] text-slate-500 font-normal mt-0.5">Rapid 90-day momentum framework</div>
            </td>
            <td className="p-4 sm:p-5 bg-blue-50/50 border-x-2 border-blue-600/30 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Committed
              </span>
              <span className="block text-[10px] text-slate-500 mt-1 font-medium">Fast time-to-value</span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ 6–12 mo. typical
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-medium border border-amber-200/60">
                ~ Inconsistent
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Slow ramp-up
              </span>
            </td>
          </tr>

          {/* Row 9 */}
          <tr className="hover:bg-slate-50/70 transition-colors">
            <td className="p-4 sm:p-5 font-semibold text-slate-900">
              <div className="text-slate-900 font-bold">In-house tech: Web, Apps &amp; AI Systems</div>
              <div className="text-[11px] text-slate-500 font-normal mt-0.5">Software engineers, React, custom AI bots</div>
            </td>
            <td className="p-4 sm:p-5 bg-blue-50/50 border-x-2 border-blue-600/30 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <svg className="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                In-House Team
              </span>
              <span className="block text-[10px] text-slate-500 mt-1 font-medium">Real engineers on staff</span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Outsourced / markup
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Not offered
              </span>
            </td>
            <td className="p-4 sm:p-5 text-center">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-medium border border-rose-200/60">
                ✕ Cost-prohibitive
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    {/* Table Card Bottom Banner */}
    <div className="bg-slate-900 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-slate-800">
      <div>
        <div className="text-white text-base sm:text-lg font-bold">Experience the Amplipath Difference</div>
        <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-xl">
          Get a growth team that blends enterprise digital strategy, technical engineering, and AI execution — without the high agency markups or legal handcuffs.
        </p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <button
          className="btn-fill cursor-pointer text-xs sm:text-sm font-bold shadow-lg"
          onClick={() => openModal('rfp')}
        >
          Request a Custom Proposal
        </button>
        <button
          className="btn-out cursor-pointer text-xs sm:text-sm font-bold text-white border-white/30 hover:border-white"
          onClick={() => openModal('lead')}
        >
          Book a Free Call
        </button>
      </div>
    </div>
  </div>
</div>

{/* ══ CLIENT RESULTS & FEATURED PORTFOLIO ══ */}
<div className="s-white" id="portfolio">
  <div className="sec-tag">CLIENT RESULTS &amp; PORTFOLIO</div>
  <h2 className="sec-h2">Real brands. Proven growth. Measurable ROI.</h2>
  <div className="aln"></div>
  <p className="sec-sub" style={{ marginBottom: '32px' }}>
    We measure success the way our clients do — in commercial revenue, pipeline generation, and market leadership. Here is a selection of verified client outcomes across our core growth engines.
  </p>

  {/* Stat Highlights Bar */}
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10">
    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5 text-center">
      <div className="text-2xl sm:text-3xl font-extrabold text-[#1A56DB] tracking-tight">+2,012%</div>
      <div className="text-xs font-semibold text-slate-700 mt-1">AI Search &amp; GEO Traffic</div>
      <div className="text-[11px] text-slate-500 mt-0.5">ChatGPT &amp; Perplexity</div>
    </div>
    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5 text-center">
      <div className="text-2xl sm:text-3xl font-extrabold text-[#1A56DB] tracking-tight">+259%</div>
      <div className="text-xs font-semibold text-slate-700 mt-1">SaaS Organic Conversions</div>
      <div className="text-[11px] text-slate-500 mt-0.5">High-intent demo pipeline</div>
    </div>
    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5 text-center">
      <div className="text-2xl sm:text-3xl font-extrabold text-[#1A56DB] tracking-tight">+2,068%</div>
      <div className="text-xs font-semibold text-slate-700 mt-1">E-Commerce Direct Revenue</div>
      <div className="text-[11px] text-slate-500 mt-0.5">Shopify rebuild &amp; CRO</div>
    </div>
    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5 text-center">
      <div className="text-2xl sm:text-3xl font-extrabold text-[#1A56DB] tracking-tight">50,000+</div>
      <div className="text-xs font-semibold text-slate-700 mt-1">Gaming Launch Wishlists</div>
      <div className="text-[11px] text-slate-500 mt-0.5">Top 10 New Release on Steam</div>
    </div>
  </div>

  {/* 4 Featured Portfolio Case Studies */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
    {/* Portfolio Item 1: Amber's Eternal */}
    <Link
      href="/work/amber"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col cursor-pointer group no-underline text-inherit"
    >
      <div className="h-44 relative overflow-hidden text-white bg-slate-900">
        <img
          src="/images/portfolio/amber.jpg"
          alt="Amber's Eternal"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-slate-950/30" />
        <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between z-10">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-white backdrop-blur-md shadow-xs border border-white/15">
              Health &amp; Beauty
            </span>
            <span className="text-white/70 text-xs font-mono">Case #01</span>
          </div>
          <div>
            <div className="text-xs text-white/80 font-medium tracking-wide drop-shadow-sm">Amber’s Eternal</div>
            <div className="text-white font-bold text-base leading-tight mt-0.5 drop-shadow-sm">Ecommerce Rebuild &amp; SEO</div>
          </div>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-3xl font-extrabold text-[#1A56DB] mb-2 tracking-tight">+140%</div>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Full-scope storefront development and technical SEO, transforming a diverse 132+ product catalogue into an organic acquisition channel with a +90% conversion lift.
          </p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Ecommerce Build</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Technical SEO</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">CRO</span>
          </div>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1A56DB] group-hover:text-blue-700">
          <span>Read Full Case Study</span>
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </div>
      </div>
    </Link>

    {/* Portfolio Item 2: Printin3D */}
    <Link
      href="/work/print"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col cursor-pointer group no-underline text-inherit"
    >
      <div className="h-44 relative overflow-hidden text-white bg-slate-900">
        <img
          src="/images/portfolio/print.jpg"
          alt="Printin3D"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-slate-950/30" />
        <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between z-10">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-white backdrop-blur-md shadow-xs border border-white/15">
              3D Printing &amp; Hardware
            </span>
            <span className="text-white/70 text-xs font-mono">Case #02</span>
          </div>
          <div>
            <div className="text-xs text-white/80 font-medium tracking-wide drop-shadow-sm">Printin3D</div>
            <div className="text-white font-bold text-base leading-tight mt-0.5 drop-shadow-sm">Shopify &amp; TikTok Shop Launch</div>
          </div>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-3xl font-extrabold text-[#1A56DB] mb-2 tracking-tight">+400%</div>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Specialist 3D-printing storefront connecting Shopify, Meta Shop and TikTok Shop with dropshipping setup and technical SEO, achieving 50%+ early sales growth.
          </p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Shopify</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">TikTok Shop</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">SEO</span>
          </div>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1A56DB] group-hover:text-blue-700">
          <span>Read Full Case Study</span>
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </div>
      </div>
    </Link>

    {/* Portfolio Item 3: Furry Fiesta */}
    <Link
      href="/work/furry"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col cursor-pointer group no-underline text-inherit"
    >
      <div className="h-44 relative overflow-hidden text-white bg-slate-900">
        <img
          src="/images/portfolio/furry.jpg"
          alt="Furry Fiesta"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-slate-950/30" />
        <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between z-10">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-white backdrop-blur-md shadow-xs border border-white/15">
              Pet Ecommerce
            </span>
            <span className="text-white/70 text-xs font-mono">Case #03</span>
          </div>
          <div>
            <div className="text-xs text-white/80 font-medium tracking-wide drop-shadow-sm">Furry Fiesta</div>
            <div className="text-white font-bold text-base leading-tight mt-0.5 drop-shadow-sm">Storefront Redesign &amp; CRO</div>
          </div>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-3xl font-extrabold text-[#1A56DB] mb-2 tracking-tight">+250%</div>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Conversion-focused storefront overhaul removing checkout friction, simplifying navigation, and turning everyday pet supply browsing into completed orders.
          </p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Store Redesign</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">CRO</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Mobile UX</span>
          </div>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1A56DB] group-hover:text-blue-700">
          <span>Read Full Case Study</span>
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </div>
      </div>
    </Link>

    {/* Portfolio Item 4: Olakunle & Partners */}
    <Link
      href="/work/ola"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col cursor-pointer group no-underline text-inherit"
    >
      <div className="h-44 relative overflow-hidden text-white bg-slate-900">
        <img
          src="/images/portfolio/ola.jpg"
          alt="Olakunle &amp; Partners"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-slate-950/30" />
        <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between z-10">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-white/20 text-white backdrop-blur-md shadow-xs border border-white/15">
              Real Estate &amp; Property
            </span>
            <span className="text-white/70 text-xs font-mono">Case #04</span>
          </div>
          <div>
            <div className="text-xs text-white/80 font-medium tracking-wide drop-shadow-sm">Olakunle &amp; Partners</div>
            <div className="text-white font-bold text-base leading-tight mt-0.5 drop-shadow-sm">Property Web Platform &amp; Lead Gen</div>
          </div>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-3xl font-extrabold text-[#1A56DB] mb-2 tracking-tight">+80%</div>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            End-to-end real estate digital platform combining property listings with structured lead capture forms and WhatsApp paths, driving an 80%+ lift in buyer enquiries.
          </p>
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Web Platform</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">Lead Generation</span>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-700">WhatsApp Routing</span>
          </div>
        </div>
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1A56DB] group-hover:text-blue-700">
          <span>Read Full Case Study</span>
          <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </div>
      </div>
    </Link>
  </div>

  {/* Bottom Portfolio CTA */}
  <div className="mt-12 p-6 sm:p-8 bg-slate-50 border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
    <div>
      <div className="text-slate-900 font-bold text-base sm:text-lg">Want to see more verified client results?</div>
      <p className="text-xs sm:text-sm text-slate-500 mt-1">
        Explore case studies across gaming, SaaS, local retail, education, and enterprise tech.
      </p>
    </div>
    <div className="flex items-center gap-3 shrink-0">
      <Link
        href="/work"
        className="btn-fill cursor-pointer text-xs sm:text-sm font-bold"
      >
        View All Case Studies &rarr;
      </Link>
      <button
        className="btn-out cursor-pointer text-xs sm:text-sm font-bold"
        onClick={() => openModal('rfp')}
      >
        Request Similar Results
      </button>
    </div>
  </div>
</div>

{/*  INDUSTRIES WE SERVE — Buyer intent targeting  */}
<div className="s-gray">
  <div className="sec-tag">INDUSTRIES WE SERVE</div>
  <h2 className="sec-h2">Deep expertise across every major industry.</h2>
  <div className="aln"></div>
  <p className="sec-sub" style={{"marginBottom":"0"}}>We've driven growth for businesses across every sector — from enterprise SaaS to local service businesses, from gaming studios to healthcare providers.</p>
  <div className="industry-grid">
    <Link href="/industries/saas" className="ind-card"><div className="ind-ico">💻</div><div className="ind-name">SaaS & Technology</div><div className="ind-desc">Demand gen, product-led SEO, developer marketing</div></Link>
    <Link href="/industries/ecommerce" className="ind-card"><div className="ind-ico">🛒</div><div className="ind-name">E-Commerce & Retail</div><div className="ind-desc">Product SEO, shopping ads, conversion optimization</div></Link>
    <Link href="/industries/healthcare" className="ind-card"><div className="ind-ico">🏥</div><div className="ind-name">Healthcare & Medical</div><div className="ind-desc">HIPAA-aware marketing, local SEO, patient acquisition</div></Link>
    <Link href="/industries/law-firms" className="ind-card"><div className="ind-ico">⚖️</div><div className="ind-name">Legal & Professional</div><div className="ind-desc">Attorney marketing, local SEO, lead generation</div></Link>
    <Link href="/industries/real-estate" className="ind-card"><div className="ind-ico">🏠</div><div className="ind-name">Real Estate</div><div className="ind-desc">Local SEO, PPC, property listing optimization</div></Link>
    <Link href="/industries/fintech" className="ind-card"><div className="ind-ico">💰</div><div className="ind-name">Finance & Fintech</div><div className="ind-desc">Regulated content, YMYL SEO, paid acquisition</div></Link>
    <Link href="/industries/education" className="ind-card"><div className="ind-ico">🎓</div><div className="ind-name">Education & Courses</div><div className="ind-desc">Student acquisition, Udemy SEO, YouTube marketing</div></Link>
    <Link href="/industries/gaming" className="ind-card"><div className="ind-ico">🎮</div><div className="ind-name">Gaming & Entertainment</div><div className="ind-desc">Steam marketing, game launch, influencer seeding</div></Link>
    <Link href="/industries/restaurants" className="ind-card"><div className="ind-ico">🍽️</div><div className="ind-name">Food & Hospitality</div><div className="ind-desc">Local SEO, reputation management, social media</div></Link>
    <Link href="/industries/home-services" className="ind-card"><div className="ind-ico">🔧</div><div className="ind-name">Roofing &amp; Home Services</div><div className="ind-desc">Local SEO, Google Maps, lead generation campaigns</div></Link>
    <Link href="/industries/nonprofits" className="ind-card"><div className="ind-ico">🤝</div><div className="ind-name">Non-Profit & NGO</div><div className="ind-desc">Donor acquisition, cause marketing, grants & visibility</div></Link>
    <Link href="/services/africa" className="ind-card"><div className="ind-ico">🌍</div><div className="ind-name">Africa Market</div><div className="ind-desc">Pan-African SEO, WhatsApp marketing, local data</div></Link>
  </div>
</div>

{/*  HOW WE WORK — Process CRO section  */}
<div className="s-dark">
  <div className="sec-tag wh">OUR PROCESS</div>
  <h2 className="sec-h2 wh">From strategy to results — in 4 clear steps.</h2>
  <div className="aln wh"></div>
  <p className="sec-sub wh" style={{"marginBottom":"40px"}}>No jargon. No guesswork. A clear, accountable process that moves your business forward from week one.</p>
  <div className="process-grid">
    <div className="proc-step">
      <div className="proc-num">1</div>
      <div className="proc-title">Discovery & Audit</div>
      <div className="proc-desc">Free strategy session. We audit your current marketing, competitors and growth opportunities — then build a custom roadmap.</div>
    </div>
    <div className="proc-step">
      <div className="proc-num">2</div>
      <div className="proc-title">Custom Growth Plan</div>
      <div className="proc-desc">A tailored 90-day plan with clear KPIs, channel recommendations and revenue projections — delivered within 5 hours.</div>
    </div>
    <div className="proc-step">
      <div className="proc-num">3</div>
      <div className="proc-title">Execute & Optimise</div>
      <div className="proc-desc">Our specialists execute the plan with weekly optimisation cycles — no set-and-forget. Every decision is data-driven.</div>
    </div>
    <div className="proc-step">
      <div className="proc-num">4</div>
      <div className="proc-title">Report & Scale</div>
      <div className="proc-desc">Monthly reports tied to revenue, not vanity metrics. We identify what's working, double down and scale what drives ROI.</div>
    </div>
  </div>
</div>

{/*  HOMEPAGE FAQ — Schema-optimized, objection-handling  */}
<div className="s-white" id="faq">
  <div className="sec-tag">FREQUENTLY ASKED QUESTIONS</div>
  <h2 className="sec-h2">Digital marketing, technology and AI—answered</h2>
  <div className="aln"></div>
  <p className="sec-sub">Clear answers about Amplipath’s services, pricing, process, SEO, GEO/AEO, web development, AI automation and measurable growth.</p>

  <div className="faq-wrap">
    {dedupedFaqs.map((faq, idx) => {
      const isWebsiteSeoFaq = faq.q.toLowerCase().includes('build my website or app');
      return (
        <details
          className="faq-item"
          key={idx}
          id={isWebsiteSeoFaq ? 'faq-website-seo' : undefined}
          open={idx === 0 || isWebsiteSeoFaq}
        >
          <summary className="faq-q">
            <span>{faq.q}</span>
            <span className="faq-plus" aria-hidden="true"></span>
          </summary>
          <div className="faq-a">
            <div className="faq-a-inner">{faq.a}</div>
          </div>
        </details>
      );
    })}
  </div>
</div>


    </div>
  );
}
