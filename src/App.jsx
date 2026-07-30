'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Database,
  Mail,
  Menu,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from 'lucide-react'
import BorderGlow from './BorderGlow'

gsap.registerPlugin(ScrollTrigger)

const assetPath = (fileName) => `${import.meta.env.BASE_URL}assets/${fileName}`

const projects = [
  {
    index: '01',
    period: '2025.09 — 2026.01',
    role: '视频数据质检员',
    title: '腾讯混元视频训练数据质检',
    en: 'Hunyuan Video Data Quality',
    kind: '视频数据 / 质检',
    visualType: 'video',
    description:
      '面向腾讯混元视频模型训练数据，负责视频筛选、内容标注复核、问题分级、返修跟进与质量验收，保证训练数据准确、完整且口径一致。',
    image: assetPath('project-dataset-v2.webp'),
    process: [
      { title: '准入检查', text: '检查格式、时长、清晰度与完整性，识别黑帧、模糊、损坏、重复及无效素材。' },
      { title: '标注复核', text: '核验人物、场景、动作、镜头及时序信息，检查文本与视频内容的一致性。' },
      { title: '分级返修', text: '按问题严重度分类，对疑难、返修及高风险数据重点复检并跟进修改。' },
      { title: '规则沉淀', text: '整理高频错误与边界案例，维护 Bad Case、正反例和规则 FAQ。' },
    ],
    result: '完成多批次质检验收，形成“发现问题—退回修改—复检确认—结果关闭”的可追踪闭环，并以典型案例推动规则补充。',
    stats: [
      { value: '准入', label: '格式 / 清晰度' },
      { value: '复核', label: '标注一致性' },
      { value: '闭环', label: '返修追踪' },
    ],
  },
  {
    index: '02',
    period: '2026.03 — 2026.06',
    role: '大模型评测质检员',
    title: '腾讯混元 Hy3 Preview 文本评测',
    en: 'Hunyuan Hy3 Preview Evaluation',
    kind: '文本能力 / 评测',
    visualType: 'evaluation',
    description:
      '围绕指令遵循、知识问答、内容创作、多轮对话与长文本理解，对评测结果进行复核、问题分级与返修验收，并参与评测集和规则优化。',
    image: assetPath('project-evaluation-v2.webp'),
    process: [
      { title: '结果复核', text: '核验评分、问题标签与理由，关注相关性、完整性、事实准确性和指令遵循。' },
      { title: '评测集整理', text: '识别重复、表述不清、参考答案错误、分类不准及难度不合理的问题。' },
      { title: '错误归因', text: '归纳答非所问、事实错误、指令遗漏、逻辑矛盾、内容重复等 Bad Case。' },
      { title: '报告闭环', text: '跟进返修复检，统计能力得分、错误类型与问题分布，协助形成阶段报告。' },
    ],
    result: '完成多批次评测质检，发现评分偏差与标签错误；沉淀高频错误清单和边界案例，为评测集优化、规则补充与阶段复盘提供依据。',
    stats: [
      { value: '复核', label: '评分 / 标签' },
      { value: '归因', label: '错误类型' },
      { value: '沉淀', label: '规则 / 报告' },
    ],
  },
]

const experiences = [
  {
    period: '2025.09 — 2026.01',
    title: '腾讯混元视频训练数据标注质检项目',
    role: '视频数据质检员',
    text: '负责训练数据准入检查、内容标注复核、问题分级、返修跟进、Bad Case 整理与部分规则维护。',
  },
  {
    period: '2026.03 — 2026.06',
    title: '腾讯混元 Hy3 Preview 文本能力评测质检项目',
    role: '大模型评测质检员',
    text: '负责评测结果复核、评测集问题识别、错误归因、返修验收，并协助规则优化和阶段报告整理。',
  },
]

const strengths = [
  {
    icon: Database,
    number: '01',
    title: '多模态数据质检',
    text: '具备视频训练数据准入、内容标注复核和质量验收经验，能准确识别错标、漏标、多标与口径冲突。',
    tags: ['Video QA', 'Label Review', 'Acceptance'],
  },
  {
    icon: Target,
    number: '02',
    title: '模型评测与分析',
    text: '从相关性、完整性、事实准确性、逻辑性与指令遵循等维度复核回答，定位评分偏差和能力短板。',
    tags: ['LLM Evaluation', 'Rubric', 'Analysis'],
  },
  {
    icon: MessageSquareText,
    number: '03',
    title: 'Bad Case 与规则维护',
    text: '归纳高频错误、疑难与边界案例，补充评分标准、正反例和 FAQ，帮助团队统一判断口径。',
    tags: ['Bad Case', 'Guideline', 'Taxonomy'],
  },
  {
    icon: ShieldCheck,
    number: '04',
    title: '质量闭环与提效',
    text: '熟悉问题定位、退回修改、复检确认和结果关闭流程，并能通过基础 Python、Vibe Coding 与数据可视化辅助整理和复盘。',
    tags: ['Quality Loop', 'Python', 'Vibe Coding'],
  },
]

function ProjectEvidence({ type }) {
  if (type === 'video') {
    return (
      <div className="evidence-board evidence-board--video" aria-label="视频训练数据质检脱敏流程示意">
        <div className="evidence-head">
          <span>VIDEO QA / DE-IDENTIFIED WORKFLOW</span>
          <b>质检工作台 · 流程重构</b>
        </div>
        <div className="frame-strip">
          {[
            ['01', 'FORMAT', '格式 / 时长'],
            ['02', 'CLARITY', '清晰度 / 完整性'],
            ['03', 'LABEL', '人物 / 动作 / 镜头'],
            ['04', 'SEQUENCE', '时序 / 文本一致性'],
          ].map(([number, label, text]) => (
            <div className="evidence-frame" key={number}>
              <span>{number}</span>
              <i />
              <b>{label}</b>
              <small>{text}</small>
              <em><Check size={12} /> REVIEWED</em>
            </div>
          ))}
        </div>
        <div className="evidence-flow">
          <span>发现问题</span><i />
          <span>退回修改</span><i />
          <span>复检确认</span><i />
          <span>结果关闭</span>
        </div>
        <div className="evidence-note">
          <span>ISSUE TAXONOMY</span>
          <div><b>错标</b><b>漏标</b><b>多标</b><b>口径冲突</b></div>
          <p>依据真实工作流程脱敏重构，不展示内部数据。</p>
        </div>
      </div>
    )
  }

  return (
    <div className="evidence-board evidence-board--evaluation" aria-label="大模型文本评测脱敏流程示意">
      <div className="evidence-head">
        <span>LLM EVALUATION / DE-IDENTIFIED WORKFLOW</span>
        <b>回答评测 · 复核矩阵</b>
      </div>
      <div className="evaluation-grid">
        <div className="response-sample">
          <span>MODEL RESPONSE / SAMPLE</span>
          <i />
          <i />
          <i className="short" />
          <div><b>问题定位</b><em>指令遗漏</em></div>
        </div>
        <div className="rubric-list">
          {['相关性', '完整性', '事实准确性', '逻辑性', '指令遵循'].map((label, index) => (
            <div key={label}>
              <span>0{index + 1}</span>
              <b>{label}</b>
              <em>{index === 2 || index === 4 ? '重点复核' : '一致'}</em>
            </div>
          ))}
        </div>
      </div>
      <div className="evidence-note">
        <span>BAD CASE</span>
        <div><b>答非所问</b><b>事实错误</b><b>逻辑矛盾</b><b>上下文不一致</b></div>
        <p>依据真实工作流程脱敏重构，不展示内部数据。</p>
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [navPinned, setNavPinned] = useState(false)
  const cursorRef = useRef(null)
  const heroRef = useRef(null)
  const rootRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return undefined

    let frame = 0
    let pointerX = 0
    let pointerY = 0
    const onMove = (event) => {
      pointerX = event.clientX
      pointerY = event.clientY
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`
        }
        frame = 0
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      gsap.set(root.querySelector('.opening-sequence'), { display: 'none' })
      return undefined
    }

    const refreshScrollTriggers = () => ScrollTrigger.refresh()
    let refreshTimer = 0
    let openingFailsafe = 0
    const context = gsap.context(() => {
      const opening = root.querySelector('.opening-sequence')
      let openingPlayed = false
      try {
        openingPlayed = window.sessionStorage.getItem('luoxin-opening-played') === '1'
      } catch {
        openingPlayed = false
      }
      const shouldPlayOpening = !openingPlayed && window.scrollY < 80 && ['', '#home'].includes(window.location.hash)

      if (shouldPlayOpening) {
        document.body.classList.add('opening-lock')
        openingFailsafe = window.setTimeout(() => {
          document.body.classList.remove('opening-lock')
          gsap.set(opening, { display: 'none' })
        }, 2600)
        const intro = gsap.timeline({
          defaults: { ease: 'expo.out' },
          onComplete: () => {
            window.clearTimeout(openingFailsafe)
            document.body.classList.remove('opening-lock')
            gsap.set(opening, { display: 'none' })
            try {
              window.sessionStorage.setItem('luoxin-opening-played', '1')
            } catch {
              // Storage can be unavailable in strict privacy modes.
            }
            ScrollTrigger.refresh()
          },
        })

        intro
          .fromTo('.opening-mark span', { yPercent: 120 }, { yPercent: 0, duration: .5, stagger: .06 }, 0)
          .fromTo('.opening-progress', { scaleX: 0 }, { scaleX: 1, duration: .72, ease: 'power3.inOut' }, .04)
          .to('.opening-panel--top', { yPercent: -101, duration: .92, ease: 'power4.inOut' }, .46)
          .to('.opening-panel--bottom', { yPercent: 101, duration: .92, ease: 'power4.inOut' }, .46)
          .fromTo('.hero .nav', { y: -24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .68 }, .69)
          .fromTo('.hero h1', {
            yPercent: 66,
            scaleX: .76,
            autoAlpha: 0,
            letterSpacing: '-.14em',
            clipPath: 'inset(100% 0 0 0)',
          }, {
            yPercent: 0,
            scaleX: 1.045,
            autoAlpha: 1,
            letterSpacing: '-.095em',
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.04,
            ease: 'expo.out',
          }, .7)
          .fromTo('.hero-microcopy', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .62 }, .96)
          .fromTo(['.hero-proof', '.hero-actions'], {
            y: 34,
            autoAlpha: 0,
          }, {
            y: 0,
            autoAlpha: 1,
            duration: .7,
            stagger: .1,
          }, 1.04)
          .fromTo('.hero-footline', { scaleX: .72, autoAlpha: 0 }, {
            scaleX: 1,
            autoAlpha: 1,
            duration: .72,
            transformOrigin: 'left center',
          }, 1.12)
          .to(opening, { autoAlpha: 0, duration: .2 }, 1.48)
      } else {
        gsap.set(opening, { display: 'none' })
      }

      const revealHeading = (section) => {
        const ghost = section.querySelector('.section-ghost-title')
        const kicker = section.querySelector('.kicker, .eyebrow')
        const heading = section.querySelector('h2')
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            toggleActions: 'play none none none',
            once: true,
          },
        })
        if (ghost) {
          timeline.fromTo(ghost, {
            xPercent: -24,
            scaleX: .64,
            autoAlpha: 0,
            clipPath: 'inset(0 100% 0 0)',
          }, {
            xPercent: 0,
            scaleX: 1,
            autoAlpha: 1,
            clipPath: 'inset(0 0% 0 0)',
            duration: 1,
            ease: 'power4.out',
          })
        }
        if (kicker) timeline.fromTo(kicker, { x: -30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .58 }, ghost ? .12 : 0)
        if (heading) {
          timeline.fromTo(heading, {
            yPercent: 52,
            autoAlpha: 0,
            clipPath: 'inset(0 0 100% 0)',
          }, {
            yPercent: 0,
            autoAlpha: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: .92,
            ease: 'expo.out',
          }, ghost ? .18 : .08)
        }
        return timeline
      }

      const about = root.querySelector('#about')
      const aboutTimeline = revealHeading(about)
      aboutTimeline.fromTo(about.querySelectorAll('.about-grid > .border-glow-card, .method-strip'), {
        y: 46,
      }, {
        y: 0,
        duration: .82,
        stagger: .1,
        ease: 'power4.out',
      }, .38)

      const experience = root.querySelector('#experience')
      const experienceTimeline = revealHeading(experience)
      experienceTimeline.fromTo(experience.querySelectorAll('.experience-summary, .timeline-item'), {
        y: 44,
      }, {
        y: 0,
        duration: .78,
        stagger: .1,
        ease: 'power4.out',
      }, .36)

      const work = root.querySelector('#work')
      revealHeading(work)
      work.querySelectorAll('.project').forEach((project) => {
        const imageWrap = project.querySelector('.project-image')
        const image = project.querySelector('.project-image img')
        const infoItems = project.querySelectorAll('.project-info > *')
        const projectTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: project,
            start: 'top 82%',
            toggleActions: 'play none none none',
            once: true,
          },
        })
        projectTimeline
          .fromTo(imageWrap, { clipPath: 'inset(0 0 100% 0)' }, {
            clipPath: 'inset(0 0 0% 0)',
            duration: .92,
            ease: 'power4.inOut',
          })
          .fromTo(infoItems, { y: 24 }, {
            y: 0,
            duration: .62,
            stagger: .05,
            ease: 'power3.out',
          }, .42)

        if (window.innerWidth > 900) {
          gsap.fromTo(image, { yPercent: -5, scale: 1.12 }, {
            yPercent: 5,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: imageWrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.15,
            },
          })
        } else {
          gsap.set(image, { scale: 1.03 })
        }
      })

      const abilities = root.querySelector('#ability')
      const abilityTimeline = revealHeading(abilities)
      abilityTimeline.fromTo(abilities.querySelectorAll('.ability-card'), {
        y: 48,
      }, {
        y: 0,
        duration: .8,
        stagger: .09,
        ease: 'power4.out',
      }, .34)
      abilityTimeline.fromTo('.toolbelt', { scaleX: .82 }, {
        scaleX: 1,
        duration: .72,
        transformOrigin: 'center',
      }, .7)

      const contact = root.querySelector('#contact')
      const contactTimeline = revealHeading(contact)
      contactTimeline
        .fromTo('.contact-actions', { y: 34 }, {
          y: 0,
          duration: .72,
          ease: 'power4.out',
        }, .4)
        .fromTo('.footer-meta', { y: 18 }, { y: 0, duration: .58 }, .64)

      window.addEventListener('load', refreshScrollTriggers, { once: true })
      refreshTimer = window.setTimeout(refreshScrollTriggers, 700)
    }, root)

    return () => {
      document.body.classList.remove('opening-lock')
      window.removeEventListener('load', refreshScrollTriggers)
      window.clearTimeout(refreshTimer)
      window.clearTimeout(openingFailsafe)
      context.revert()
    }
  }, [])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isHeroVisible = entry.isIntersecting
        setNavPinned(!isHeroVisible)
        const video = hero.querySelector('.hero-video')
        if (!video) return
        if (isHeroVisible) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0, rootMargin: '-96px 0px 0px 0px' },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const closeOutside = (event) => {
      if (!event.target.closest('.nav, .floating-nav-inner')) setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [menuOpen])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('luox6372@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:luox6372@gmail.com'
    }
  }

  return (
    <main ref={rootRef}>
      <div className="cursor-glow" ref={cursorRef} aria-hidden="true" />
      <div className="opening-sequence" aria-hidden="true">
        <div className="opening-panel opening-panel--top" />
        <div className="opening-panel opening-panel--bottom" />
        <div className="opening-mark">
          <span>LUOXIN</span>
          <span>AI TRAINER / PORTFOLIO</span>
        </div>
        <div className="opening-progress" />
      </div>

      <header className={navPinned ? 'floating-nav is-visible' : 'floating-nav'}>
        <div className="floating-nav-inner shell">
          <a className="brand" href="#home" aria-label="返回首页">
            <span>LUOXIN</span>
            <i />
          </a>
          <nav className={menuOpen ? 'nav-links floating-links is-open' : 'nav-links floating-links'}>
            <a href="#about" onClick={() => setMenuOpen(false)}>关于</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>经历</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>项目</a>
            <a href="#ability" onClick={() => setMenuOpen(false)}>能力</a>
          </nav>
          <a className="contact-pill" href="#contact">
            <span className="status-dot" />
            和我聊聊
            <ArrowUpRight size={15} />
          </a>
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? '关闭导航' : '打开导航'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero" id="home" ref={heroRef}>
        <div
          className="hero-stage"
          style={{ '--hero-poster': `url("${assetPath('hero-poster.jpg')}")` }}
        >
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            aria-hidden="true"
            poster={assetPath('hero-poster.jpg')}
          >
            <source media="(min-width: 721px)" src={`${assetPath('hero-loop.mp4')}?v=2`} type="video/mp4" />
          </video>
          <div className="hero-noise" />
          <div className="hero-shade" />

          <header className="nav shell">
            <a className="brand" href="#home" aria-label="返回首页">
              <span>LUOXIN</span>
              <i />
            </a>
            <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'}>
              <a href="#about" onClick={() => setMenuOpen(false)}>关于</a>
              <a href="#experience" onClick={() => setMenuOpen(false)}>经历</a>
              <a href="#work" onClick={() => setMenuOpen(false)}>项目</a>
              <a href="#ability" onClick={() => setMenuOpen(false)}>能力</a>
            </nav>
            <a className="contact-pill" href="#contact">
              <span className="status-dot" />
              和我聊聊
              <ArrowUpRight size={15} />
            </a>
            <button
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? '关闭导航' : '打开导航'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </header>

          <div className="hero-content shell">
            <div className="hero-editorial">
              <h1>AI TRAINER</h1>

              <p className="hero-microcopy">
                <b>罗鑫 / AI 训练师</b>
                <span>本科在读 · 数据质检 / 模型评测 · 可到岗</span>
              </p>

              <div className="hero-proof">
                <span>/// PROJECT EXPERIENCE</span>
                <strong>腾讯混元项目</strong>
                <p>视频训练数据质检 · 文本能力评测</p>
              </div>

              <div className="hero-actions">
                <a className="hero-project-cta" href="#work">
                  <span>查看项目案例</span>
                  <ArrowUpRight size={18} />
                </a>
                <a className="hero-contact-cta" href="#contact">
                  联系我
                  <ArrowDownRight size={17} />
                </a>
              </div>
            </div>

            <div className="hero-footline">
              <span>PORTFOLIO / 2026</span>
              <span>VIDEO DATA QA · MODEL EVALUATION · BAD CASE</span>
              <a href="#about">向下探索 <ArrowDownRight size={14} /></a>
            </div>
          </div>
          <div className="side-note">SCROLL TO EXPLORE — 01 / 05</div>
        </div>
      </section>

      {navPinned && (
        <div className="grainient-backdrop grainient-fallback" aria-hidden="true" />
      )}

      <section className="about section shell" id="about">
        <div className="section-index">/ 01</div>
        <div className="about-heading">
          <p className="kicker">ABOUT ME</p>
          <h2>让质量问题<br />可定位、可追踪、可复盘。</h2>
        </div>

        <div className="about-grid">
          <BorderGlow
            className="portrait-glow"
            edgeSensitivity={26}
            glowColor="84 100 62"
            backgroundColor="#080b0b"
            borderRadius={0}
            glowRadius={30}
            glowIntensity={0.85}
            coneSpread={28}
            animated
            colors={['#c8ff40', '#12505b', '#dfe7df']}
            fillOpacity={0.14}
          >
            <div className="portrait">
              <img className="portrait-photo" src={assetPath('luoxin-portrait-v2.webp')} alt="罗鑫个人形象照" />
              <div className="portrait-grid" />
              <div className="portrait-orbit orbit-one" />
              <div className="portrait-orbit orbit-two" />
              <div className="portrait-label">LUO XIN / AI TRAINER</div>
            </div>
          </BorderGlow>

          <BorderGlow
            className="profile-copy-glow"
            edgeSensitivity={26}
            glowColor="84 100 62"
            backgroundColor="#080b0b"
            borderRadius={0}
            glowRadius={30}
            glowIntensity={0.72}
            coneSpread={28}
            colors={['#c8ff40', '#12505b', '#dfe7df']}
            fillOpacity={0.1}
          >
          <div className="about-copy">
            <p className="lead">
              我做的不只是检查对错，
              <span>更要让每个质量问题有依据、有闭环。</span>
            </p>
            <p>
              攀枝花学院本科在读，定位为 AI 训练师（数据质检 / 模型评测方向）。曾参与腾讯混元视频训练数据质检与 Hy3 Preview
              文本能力评测，熟悉数据复核、问题分级、返修验收、Bad Case 整理与规则维护，能够结合质检结果定位问题并推动流程优化。
            </p>
            <div className="profile-list">
              <div><span>姓名</span><b>罗鑫 / LUO XIN</b></div>
              <div><span>方向</span><b>数据质检 / 模型评测</b></div>
              <div><span>教育</span><b>攀枝花学院 · 2027 届本科</b></div>
              <div><span>经历</span><b>腾讯混元项目 · AI 训练师实习生</b></div>
              <div><span>状态</span><b className="available"><i />可到岗</b></div>
            </div>
            <div className="mini-contact">
              <Mail size={17} />
              <a href="mailto:luox6372@gmail.com">luox6372@gmail.com</a>
              <button onClick={copyEmail} aria-label="复制邮箱">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? '已复制' : '复制邮箱'}</span>
              </button>
            </div>
          </div>
          </BorderGlow>
        </div>

        <div className="method-strip">
          <div><span>VIDEO QA</span><b>视频训练数据质检</b></div>
          <div><span>LLM EVALUATION</span><b>文本能力评测</b></div>
          <div><span>BAD CASE</span><b>错误归因与规则维护</b></div>
          <div><span>QUALITY LOOP</span><b>返修、复检与结果关闭</b></div>
        </div>
      </section>

      <section className="experience section shell" id="experience">
        <div className="section-index">/ 02</div>
        <div className="section-ghost-title" aria-hidden="true">EXPERIENCE</div>
        <div className="experience-head">
          <div>
            <p className="kicker">WORK EXPERIENCE</p>
            <h2>真实项目里，<br />把质量做成闭环。</h2>
          </div>
          <p>从多模态训练数据到文本模型评测，<br />用一致的质量意识连接数据与模型表现。</p>
        </div>

        <div className="experience-layout">
          <aside className="experience-summary">
            <p>TENCENT HUNYUAN PROJECT</p>
            <h3>AI 训练师实习生</h3>
            <time>2025.09 — 2026.06</time>
            <div className="experience-tags">
              <span>视频数据质检</span>
              <span>文本能力评测</span>
              <span>Bad Case</span>
              <span>规则维护</span>
              <span>返修闭环</span>
            </div>
          </aside>
          <div className="experience-timeline">
            {experiences.map((item, index) => (
              <article className="timeline-item" key={item.title}>
                <div className="timeline-number">0{index + 1}</div>
                <div>
                  <time>{item.period}</time>
                  <p>{item.role}</p>
                  <h3>{item.title}</h3>
                  <span>{item.text}</span>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="work section" id="work">
        <div className="shell">
          <div className="section-index">/ 03</div>
          <div className="section-ghost-title" aria-hidden="true">SELECTED WORK</div>
          <div className="section-topline">
            <div>
              <p className="kicker">SELECTED WORK</p>
              <h2>精选项目</h2>
            </div>
            <p>以岗位核心能力为导向的<br />训练与评测项目集。</p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.index}>
                <div className="project-visual">
                  <div className="project-image">
                    <img
                      className="project-atmosphere"
                      src={project.image}
                      alt=""
                      width="1672"
                      height="941"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                    <div className="project-index">{project.index} / {String(projects.length).padStart(2, '0')}</div>
                    <div className="project-type">{project.kind}</div>
                    <ProjectEvidence type={project.visualType} />
                  </div>
                  <div className="project-visual-caption">
                    <span>CASE STUDY</span>
                    <span>{project.process.map((step) => step.title).join('  →  ')}</span>
                  </div>
                </div>
                <div className="project-info">
                  <div className="project-heading">
                    <p>{project.en} · {project.period}</p>
                    <h3>{project.title}</h3>
                    <span className="project-role">{project.role}</span>
                  </div>
                  <div className="project-challenge">
                    <span>CHALLENGE</span>
                    <p className="project-desc">{project.description}</p>
                  </div>
                  <div className="project-process">
                    <p>ACTION / WORKFLOW</p>
                    <ol>
                      {project.process.map((step, stepIndex) => (
                        <li key={step.title}>
                          <span>0{stepIndex + 1}</span>
                          <div><b>{step.title}</b><small>{step.text}</small></div>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="project-result">
                    <span>OUTCOME</span>
                    <p>{project.result}</p>
                  </div>
                  <div className="project-footer">
                    <ul className="project-stats">
                      {project.stats.map((stat) => (
                        <li key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></li>
                      ))}
                    </ul>
                    <span className="project-disclaimer">脱敏流程重构</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="abilities section shell" id="ability">
        <div className="section-index">/ 04</div>
        <div className="ability-head">
          <div>
            <p className="kicker">CORE ABILITIES</p>
            <h2>我的优势，<br />不止是“会用 AI”。</h2>
          </div>
          <p>把语言敏感度、结构化思考与质量意识，<br />转化为可以交付的模型改进结果。</p>
        </div>

        <div className="ability-grid">
          {strengths.map(({ icon: Icon, ...item }) => (
            <article className="ability-card" key={item.number}>
              <div className="card-top">
                <span>{item.number}</span>
                <Icon size={25} strokeWidth={1.4} />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <ul>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </article>
          ))}
        </div>

        <div className="toolbelt">
          <span>基础实践 /</span>
          <div>Python 数据处理</div><i />
          <div>Vibe Coding</div><i />
          <div>Agent 实践</div><i />
          <div>数据可视化</div><i />
          <div>QA Tools</div>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-glow" />
        <div className="section-ghost-title" aria-hidden="true">CONTACT</div>
        <div className="shell contact-inner">
          <div className="eyebrow">
            <span>LET'S WORK TOGETHER</span>
            <span>OPEN TO OPPORTUNITIES</span>
          </div>
          <div className="contact-title">
            <p>2027 届本科 · 数据质检 / 模型评测 · 可到岗</p>
            <h2>认真训练 AI 的人，<br />我们聊聊。</h2>
          </div>
          <div className="contact-actions">
            <a className="email-link" href="mailto:luox6372@gmail.com">
              <span>luox6372@gmail.com</span>
              <ArrowUpRight />
            </a>
            <button className="copy-email-footer" onClick={copyEmail}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? '邮箱已复制' : '复制邮箱'}
            </button>
          </div>
          <div className="footer-meta">
            <span>© 2026 LUO XIN</span>
            <span>AI TRAINER · DATA QA / MODEL EVALUATION</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
        <Sparkles className="footer-spark" strokeWidth={0.7} />
      </footer>
    </main>
  )
}

export default App
