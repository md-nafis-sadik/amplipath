'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { dedupeFaqs, FaqEntry } from '@/lib/faqs';
import { AI_WORKFLOW_QA, STATIC_AI_FAQS } from '@/data/pageFaqs';

export default function AiClient({ initialFaqs }: { initialFaqs?: FaqEntry[] }) {
  const [faqsList, setFaqsList] = useState<FaqEntry[]>(() =>
    dedupeFaqs(initialFaqs && initialFaqs.length > 0 ? initialFaqs : STATIC_AI_FAQS)
  );

  useEffect(() => {
    fetch('/api/faqs?page=%2Fai')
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
    <div className="pg on" id="pg-ai">
      <div className="hero">
        <div className="hero-bar"></div>
        <div className="h-tag"><div className="h-dot"></div>AI and technology</div>
        <h1 className="h-h1" style={{ fontSize: '38px' }}>
          AI consulting, workflow automation and custom AI agents
        </h1>
        <p className="h-sub">
          We help businesses choose which tasks to automate and build the software to do it. An AI assistant can answer routine questions, collect the details your sales team needs and send the enquiry to your CRM. We define when it should hand the conversation to a person and test the workflow before launch.
        </p>
        <div className="h-btns">
          <Link href="/contact?service=ai" className="btn-fill">Discuss an AI workflow</Link>
          <Link href="/services/ai-development" className="btn-out">Explore AI development services</Link>
        </div>
      </div>

      <div className="s-white">
        <div className="sec-tag">CORE AI CAPABILITIES</div>
        <h2 className="sec-h2">Where AI fits into everyday work</h2>
        <div className="aln"></div>
        <p className="sec-sub" style={{ marginBottom: '24px' }}>
          Start with one process your team can describe from beginning to end. We map its inputs, connect the tools involved and agree who reviews exceptions.
        </p>

        <h3 className="text-base font-bold text-slate-900 mb-4">Four examples to explore.</h3>
        <div className="sg2">
          <div className="scard">
            <div className="sc-ico">📥</div>
            <div className="sc-n">Enquiry routing</div>
            <div className="sc-d">Classify a request and send it to the right CRM queue.</div>
          </div>
          <div className="scard">
            <div className="sc-ico">💬</div>
            <div className="sc-n">Knowledge assistants</div>
            <div className="sc-d">Answer from approved material and offer a human handoff.</div>
          </div>
          <div className="scard">
            <div className="sc-ico">📊</div>
            <div className="sc-n">Reporting</div>
            <div className="sc-d">Assemble agreed metrics and flag gaps.</div>
          </div>
          <div className="scard">
            <div className="sc-ico">🔗</div>
            <div className="sc-n">Workflow integration</div>
            <div className="sc-d">Pass reviewed data between the tools your team uses.</div>
          </div>
        </div>

        {/* Links and Q&A placed with workflow examples */}
        <div className="mt-8 p-6 rounded-xl border border-slate-200 bg-slate-50 max-w-4xl">
          <h3 className="text-base font-bold text-slate-900 mb-2">{AI_WORKFLOW_QA.q}</h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">{AI_WORKFLOW_QA.a}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
            <Link href="/services/aiconsult" className="text-[#1A56DB] hover:underline">AI consulting</Link>
            <span className="text-slate-300">•</span>
            <Link href="/services/aiagents" className="text-[#1A56DB] hover:underline">AI agents</Link>
            <span className="text-slate-300">•</span>
            <Link href="/services/geo" className="text-[#1A56DB] hover:underline">AI search visibility</Link>
            <span className="text-slate-300">•</span>
            <Link href="/services/ai-development" className="text-[#1A56DB] hover:underline">Custom development</Link>
          </div>
        </div>
      </div>

      <div className="s-gray">
        <div className="sec-tag">GEO / AEO — AI SEARCH OPTIMIZATION</div>
        <h2 className="sec-h2">Be found in ChatGPT, Gemini and the AI engines replacing Google.</h2>
        <div className="aln"></div>
        <p className="sec-sub" style={{ marginBottom: '28px' }}>
          Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) represent a major shift in how buyers research products and services. Amplipath offers structured GEO/AEO as a managed service.
        </p>
        <div className="sg">
          <Link href="/services/geo" className="scard">
            <div className="sc-ico">🤖</div>
            <div className="sc-n">GEO / AEO Consulting</div>
            <div className="sc-d">Audit your brand&apos;s current AI search presence — with a structured plan to improve clarity and citations across ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews.</div>
            <div className="sc-more">Learn more →</div>
          </Link>
          <Link href="/services/ai-brand-positioning" className="scard">
            <div className="sc-ico">✨</div>
            <div className="sc-n">AI Content Strategy</div>
            <div className="sc-d">Content frameworks, buyer Q&amp;A and topic structures designed so both search engines and AI systems can retrieve accurate answers.</div>
            <div className="sc-more">Learn more →</div>
          </Link>
          <Link href="/services/ai-brand-positioning" className="scard">
            <div className="sc-ico">🎨</div>
            <div className="sc-n">AI Brand Positioning</div>
            <div className="sc-d">Define and document your brand&apos;s digital entity information so AI systems describe your services and positioning accurately.</div>
            <div className="sc-more">Learn more →</div>
          </Link>
        </div>
      </div>

      <div className="s-dark">
        <div className="sec-tag wh">AI DEVELOPMENT SERVICES</div>
        <h2 className="sec-h2 wh">We build intelligent systems that support your team.</h2>
        <div className="aln wh"></div>
        <div className="sg2">
          <Link href="/services/ai-development" className="scard dark">
            <div className="sc-ico">🧠</div>
            <div className="sc-n wh">AI Development &amp; Integration</div>
            <div className="sc-d wh">Custom AI-powered applications, LLM integrations (OpenAI, Claude, Gemini), data pipelines and production workflows built for your specific business context.</div>
            <div className="sc-more">Learn more →</div>
          </Link>
          <Link href="/services/chatbot" className="scard dark">
            <div className="sc-ico">💬</div>
            <div className="sc-n wh">AI Chatbot Development</div>
            <div className="sc-d wh">Domain-trained chatbots for sales qualification, customer support and lead capture — grounded in your approved documentation with human handoff.</div>
            <div className="sc-more">Learn more →</div>
          </Link>
          <Link href="/services/aiagents" className="scard dark">
            <div className="sc-ico">⚡</div>
            <div className="sc-n wh">AI Agents &amp; Automation</div>
            <div className="sc-d wh">Workflow automations and AI agents that handle repetitive tasks — routing enquiries, updating CRMs and preparing reports with defined review checkpoints.</div>
            <div className="sc-more">Learn more →</div>
          </Link>
          <Link href="/services/aiconsult" className="scard dark">
            <div className="sc-ico">🗺️</div>
            <div className="sc-n wh">AI Technology Consulting</div>
            <div className="sc-d wh">Not sure where AI fits? We audit your workflows, identify practical automation opportunities and scope an implementation roadmap.</div>
            <div className="sc-more">Learn more →</div>
          </Link>
        </div>
      </div>

      <div className="s-white" id="faq">
        <div className="sec-tag">AI &amp; TECHNOLOGY FAQ</div>
        <h2 className="sec-h2">Questions about AI automation, AI agents and app development.</h2>
        <div className="aln"></div>
        <p className="sec-sub">Understand what Amplipath can build, how implementation works, what affects cost and timelines, how your data is protected, and how we measure the business value of each solution.</p>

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
