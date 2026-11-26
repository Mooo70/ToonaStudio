import { CheckCircle2, Cpu, ExternalLink, Github, ShieldCheck, Terminal, Workflow } from 'lucide-react'
import { COMPLIANCE_CHECKLIST, PRODUCTION_SOP } from '../data/sop'
import { SKILL_GROUPS, TOOLS } from '../data/tools'
import type { Lang } from '../types'
import { RichText } from './RichText'

interface ToolsAndSkillsProps {
  lang: Lang
  onZoomImage: (src: string, caption: string) => void
}

export function ToolsAndSkills({ lang, onZoomImage }: ToolsAndSkillsProps) {
  return (
    <>
      {/* Pillar 3: Self-built AI Engineering Systems */}
      <section id="systems" className="border-b border-white/[0.07] bg-[#0B0E14]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-teal-300">
              <Cpu className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? 'PILLAR 03 · 自研 AI 工具与工程系统' : 'PILLAR 03 · SHIPPED AI TOOLING & AGENT SYSTEMS'}</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {lang === 'zh'
                ? '不止会用工具：亲手造出服务创作与研究的 3 套系统'
                : 'Beyond Using Tools: 3 Shipped Systems Built for Real Workflows'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              {lang === 'zh'
                ? '每一套工具都从真实创作痛点长出来，具备防呆校验、离线自检与完整踩坑复盘——证明「用 AI Coding 快速把产品想法跑通上线」的落地能力。'
                : 'Every system grew from a real production bottleneck—complete with guardrails, offline assertions, and documented engineering trade-offs.'}
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {TOOLS.map((tool) => (
              <article
                key={tool.id}
                className="grid gap-6 rounded-2xl border border-white/10 bg-[#10141C] p-5 sm:p-6 lg:grid-cols-12"
              >
                {/* Left Visual / Terminal Proof */}
                <div className="lg:col-span-5">
                  {tool.screenshotAspect === 'terminal' ? (
                    <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#07090D]">
                      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0E121A] px-3.5 py-2 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1.5 text-teal-300">
                          <Terminal className="h-3.5 w-3.5" />
                          <span>wta.py · Obsidian Pipeline</span>
                        </span>
                        <span className="text-zinc-500">9/9 UNIT TESTS PASS</span>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-zinc-300">
{`$ python wta.py doctor
✓ ffmpeg / ffprobe ready
✓ local Whisper ASR @ 127.0.0.1:47110
✓ Vault: D:\\Toona_Base\\Watch to Action

$ python wta.py prepare "<douyin_share_url>"
→ Verified media + chunked Whisper transcript
→ Extracted 6 visual keyframes (anti-hallucination)

$ python wta.py finalize var/jobs/<id> analysis.json
→ Schema validated (worth_keeping: true)
→ Written to Obsidian Video Notes ✓`}
                      </pre>
                      <div className="border-t border-white/[0.06] bg-[#0B0E14] px-4 py-2.5 font-mono text-[11px] text-amber-300">
                        {lang === 'zh'
                          ? '强制视觉帧核验 + 区分「作者声称 vs 实证事实」'
                          : 'Mandatory visual frame audit + claim-vs-evidence separation'}
                      </div>
                    </div>
                  ) : tool.screenshotAspect === 'phone' ? (
                    <div className="flex h-full flex-col items-center justify-center rounded-xl border border-white/10 bg-[#07090D] p-4">
                      <button
                        type="button"
                        onClick={() => onZoomImage(tool.screenshot!, `${tool.name} · Xiaomi 15 Android 16`)}
                        className="group relative cursor-zoom-in overflow-hidden rounded-[22px] border-2 border-white/15 bg-black shadow-2xl"
                      >
                        <img
                          src={tool.screenshot}
                          alt={tool.name}
                          className="max-h-[380px] w-auto object-contain transition duration-300 group-hover:scale-[1.02]"
                        />
                      </button>
                      <span className="mt-3 font-mono text-[11px] text-zinc-500">
                        Xiaomi 15 · Android 16 · Kotlin/Compose + Python 3.12
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <button
                        type="button"
                        onClick={() => onZoomImage(tool.screenshot!, `${tool.name} · Multi-Model Studio`)}
                        className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-[#07090D] transition hover:border-amber-400/40"
                      >
                        <img
                          src={tool.screenshot}
                          alt={tool.name}
                          className="w-full object-cover"
                        />
                      </button>
                      {tool.secondaryScreenshot && (
                        <button
                          type="button"
                          onClick={() =>
                            onZoomImage(
                              tool.secondaryScreenshot!,
                              `${tool.name} · White-Model & Green-Screen Preset`
                            )
                          }
                          className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-[#07090D] transition hover:border-teal-400/40"
                        >
                          <img
                            src={tool.secondaryScreenshot}
                            alt={`${tool.name} preset`}
                            className="max-h-44 w-full object-cover object-top"
                          />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Right Details & Pitfalls */}
                <div className="flex flex-col justify-between gap-4 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-white">{tool.name}</h3>
                        <span className="rounded-full border border-teal-400/30 bg-teal-400/10 px-2.5 py-0.5 font-mono text-[11px] text-teal-300">
                          {tool.status[lang]}
                        </span>
                      </div>
                      {tool.repoUrl && (
                        <a
                          href={tool.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-amber-400/40 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ExternalLink className="h-3 w-3 text-zinc-500" />
                        </a>
                      )}
                    </div>

                    <p className="mt-1.5 text-sm text-amber-200/90">{tool.tagline[lang]}</p>

                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                      {tool.metrics.map((m, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-white/[0.07] bg-[#0B0E14] p-2.5"
                        >
                          <div className="font-mono text-xs font-bold text-white sm:text-sm">
                            {typeof m.value === 'string' ? m.value : m.value[lang]}
                          </div>
                          <div className="mt-0.5 text-[11px] text-zinc-500">{m.label[lang]}</div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/[0.06] bg-[#0B0E14] p-3.5 text-xs leading-relaxed">
                        <div className="font-mono text-[11px] text-amber-300">
                          {lang === 'zh' ? '真实痛点' : 'Pain Point'}
                        </div>
                        <p className="mt-1 text-zinc-300">
                          <RichText text={tool.problem[lang]} />
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/[0.06] bg-[#0B0E14] p-3.5 text-xs leading-relaxed">
                        <div className="font-mono text-[11px] text-teal-300">
                          {lang === 'zh' ? '核心架构' : 'Architecture'}
                        </div>
                        <p className="mt-1 text-zinc-300">
                          <RichText text={tool.architecture[lang]} />
                        </p>
                      </div>
                    </div>

                    {/* Engineering Pitfalls */}
                    <div className="mt-4">
                      <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                        {lang === 'zh' ? '关键工程取舍与排障实录' : 'Key Engineering Trade-Offs & Fixes'}
                      </div>
                      <div className="space-y-2">
                        {tool.pitfalls.map((p, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-white/[0.06] bg-[#0A0D13] p-3 text-xs"
                          >
                            <div className="font-semibold text-white">{p.title[lang]}</div>
                            <div className="mt-1 text-zinc-400">
                              <span className="text-rose-300">{lang === 'zh' ? '坑点：' : 'Issue: '}</span>
                              <RichText text={p.symptom[lang]} />
                            </div>
                            <div className="mt-1 text-zinc-300">
                              <span className="text-emerald-300">{lang === 'zh' ? '解法：' : 'Fix: '}</span>
                              <RichText text={p.fix[lang]} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-3">
                    {tool.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/10 bg-[#0A0D12] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Skills Ecosystem */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#10141C] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {lang === 'zh'
                    ? '跨 Agent 技能生态（D:\\Skills · 15+ 可复用 Skill）'
                    : 'Cross-Agent Skill Ecosystem (15+ Reusable Skills)'}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  {lang === 'zh'
                    ? '把每次验证有效的工作流固化为标准 SKILL.md，并在 Antigravity、Codex 与 Obsidian Context OS 之间共享复用。'
                    : 'Every proven workflow is compiled into a reusable SKILL.md shared across Antigravity, Codex, and Obsidian Context OS.'}
                </p>
              </div>
              <span className="rounded-lg border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-300">
                Obsidian Context OS Synced
              </span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {SKILL_GROUPS.map((group, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.07] bg-[#0B0E14] p-4"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-white">{group.name[lang]}</h4>
                    <span className="font-mono text-xs text-zinc-500">{group.count}</span>
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {group.items.map((sk) => (
                      <li key={sk.name} className="text-xs">
                        <div className="flex items-center gap-1.5">
                          <code className="font-mono text-teal-300">{sk.name}</code>
                          {sk.custom && (
                            <span className="rounded bg-amber-400/15 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                              {lang === 'zh' ? '自建' : 'Custom'}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-400">
                          {sk.desc[lang]}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SOP & Compliance Summary */}
      <section id="sop" className="border-b border-white/[0.07] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* 6-Stage Production SOP */}
            <div className="rounded-2xl border border-white/10 bg-[#10141C] p-5 sm:p-6 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
                <Workflow className="h-4 w-4" />
                <span>{lang === 'zh' ? 'AIGC 标准化生产 SOP' : 'Standardized AIGC Production SOP'}</span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-white">
                {lang === 'zh'
                  ? '从需求到资产回流的 6 步闭环'
                  : '6-Stage Closed Loop from Brief to Codified Skill'}
              </h3>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {PRODUCTION_SOP.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-xl border border-white/[0.07] bg-[#0B0E14] p-3.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-400">
                        {item.step}
                      </span>
                      <span className="text-xs font-semibold text-white">
                        {item.title[lang]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                      {item.note[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Copyright & Safety Checklist */}
            <div className="rounded-2xl border border-white/10 bg-[#10141C] p-5 sm:p-6 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-teal-300">
                <ShieldCheck className="h-4 w-4" />
                <span>{lang === 'zh' ? '商业合规与安全红线' : 'Compliance & Safety Guardrails'}</span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-white">
                {lang === 'zh' ? 'AI 内容交付检查清单' : 'AI Delivery & Copyright Checklist'}
              </h3>

              <div className="mt-5 space-y-3">
                {COMPLIANCE_CHECKLIST.map((c, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3 rounded-xl border border-white/[0.07] bg-[#0B0E14] p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                    <div>
                      <div className="text-xs font-semibold text-white">{c.title[lang]}</div>
                      <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                        {c.detail[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
