'use client'

import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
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

const Grainient = lazy(() => import('./Grainient'))
const assetPath = (fileName) => `${import.meta.env.BASE_URL}assets/${fileName}`

const projects = [
  {
    index: '01',
    period: '2025.09 — 2026.01',
    role: '视频数据质检员',
    title: '腾讯混元视频训练数据质检',
    en: 'Hunyuan Video Data Quality',
    kind: '视频数据 / 质检',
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
      { value: '视频', label: '数据形态' },
      { value: '04', label: '核心质检环节' },
      { value: '闭环', label: '返修机制' },
    ],
  },
  {
    index: '02',
    period: '2026.03 — 2026.06',
    role: '大模型评测质检员',
    title: '腾讯混元 Hy3 Preview 文本评测',
    en: 'Hunyuan Hy3 Preview Evaluation',
    kind: '文本能力 / 评测',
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
      { value: '05', label: '核心评测场景' },
      { value: '05', label: '关键复核维度' },
      { value: '闭环', label: '返修复核' },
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
    text: '熟悉问题定位、退回修改、复检确认和结果关闭流程，并能用 Vibe Coding、Agent 与数据可视化辅助提效。',
    tags: ['Quality Loop', 'Vibe Coding', 'Agent'],
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [navPinned, setNavPinned] = useState(false)
  const cursorRef = useRef(null)
  const heroRef = useRef(null)
  const rootRef = useRef(null)

  useEffect(() => {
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
    const context = gsap.context(() => {
      const opening = root.querySelector('.opening-sequence')
      const shouldPlayOpening = window.scrollY < 80 && ['', '#home'].includes(window.location.hash)

      if (shouldPlayOpening) {
        document.body.classList.add('opening-lock')
        const intro = gsap.timeline({
          defaults: { ease: 'expo.out' },
          onComplete: () => {
            document.body.classList.remove('opening-lock')
            gsap.set(opening, { display: 'none' })
            ScrollTrigger.refresh()
          },
        })

        intro
          .fromTo('.opening-mark span', { yPercent: 120 }, { yPercent: 0, duration: .8, stagger: .08 }, 0)
          .fromTo('.opening-progress', { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }, .08)
          .to('.opening-panel--top', { yPercent: -101, duration: 1.35, ease: 'power4.inOut' }, .72)
          .to('.opening-panel--bottom', { yPercent: 101, duration: 1.35, ease: 'power4.inOut' }, .72)
          .fromTo('.hero .nav', { y: -34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.15 }, .98)
          .fromTo('.hero h1', {
            yPercent: 78,
            scaleX: .68,
            autoAlpha: 0,
            letterSpacing: '-.16em',
            clipPath: 'inset(100% 0 0 0)',
          }, {
            yPercent: 0,
            scaleX: 1.045,
            autoAlpha: 1,
            letterSpacing: '-.095em',
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.75,
            ease: 'expo.out',
          }, 1.02)
          .fromTo('.hero-microcopy', { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1 }, 1.5)
          .fromTo(['.hero-metric', '.hero-project-cta', '.hero-manifesto'], {
            y: 58,
            autoAlpha: 0,
          }, {
            y: 0,
            autoAlpha: 1,
            duration: 1.15,
            stagger: .14,
          }, 1.62)
          .fromTo('.hero-footline', { scaleX: .72, autoAlpha: 0 }, {
            scaleX: 1,
            autoAlpha: 1,
            duration: 1.15,
            transformOrigin: 'left center',
          }, 1.72)
          .to(opening, { autoAlpha: 0, duration: .35 }, 2.15)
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
            duration: 1.5,
            ease: 'power4.out',
          })
        }
        if (kicker) timeline.fromTo(kicker, { x: -44, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .9 }, ghost ? .18 : 0)
        if (heading) {
          timeline.fromTo(heading, {
            yPercent: 52,
            autoAlpha: 0,
            clipPath: 'inset(0 0 100% 0)',
          }, {
            yPercent: 0,
            autoAlpha: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.45,
            ease: 'expo.out',
          }, ghost ? .26 : .12)
        }
        return timeline
      }

      const about = root.querySelector('#about')
      const aboutTimeline = revealHeading(about)
      aboutTimeline.fromTo(about.querySelectorAll('.about-grid > .border-glow-card, .metrics-glow'), {
        y: 92,
        autoAlpha: 0,
        clipPath: 'inset(0 0 100% 0)',
      }, {
        y: 0,
        autoAlpha: 1,
        clipPath: 'inset(0 0 0% 0)',
        duration: 1.25,
        stagger: .16,
        ease: 'power4.out',
      }, .55)

      const experience = root.querySelector('#experience')
      const experienceTimeline = revealHeading(experience)
      experienceTimeline.fromTo(experience.querySelectorAll('.experience-summary, .timeline-item'), {
        y: 76,
        autoAlpha: 0,
        clipPath: 'inset(0 0 100% 0)',
      }, {
        y: 0,
        autoAlpha: 1,
        clipPath: 'inset(0 0 0% 0)',
        duration: 1.2,
        stagger: .15,
        ease: 'power4.out',
      }, .5)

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
            duration: 1.45,
            ease: 'power4.inOut',
          })
          .fromTo(infoItems, { y: 44, autoAlpha: 0 }, {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: .09,
            ease: 'power3.out',
          }, .72)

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
        y: 96,
        autoAlpha: 0,
        clipPath: 'inset(0 0 100% 0)',
      }, {
        y: 0,
        autoAlpha: 1,
        clipPath: 'inset(0 0 0% 0)',
        duration: 1.2,
        stagger: .14,
        ease: 'power4.out',
      }, .5)
      abilityTimeline.fromTo('.toolbelt', { scaleX: .72, autoAlpha: 0 }, {
        scaleX: 1,
        autoAlpha: 1,
        duration: 1.15,
        transformOrigin: 'center',
      }, 1)

      const contact = root.querySelector('#contact')
      const contactTimeline = revealHeading(contact)
      contactTimeline
        .fromTo('.email-link', { y: 54, autoAlpha: 0, clipPath: 'inset(100% 0 0 0)' }, {
          y: 0,
          autoAlpha: 1,
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.25,
          ease: 'power4.out',
        }, .58)
        .fromTo('.footer-meta', { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .9 }, .92)

      window.addEventListener('load', refreshScrollTriggers, { once: true })
      refreshTimer = window.setTimeout(refreshScrollTriggers, 700)
    }, root)

    return () => {
      document.body.classList.remove('opening-lock')
      window.removeEventListener('load', refreshScrollTriggers)
      window.clearTimeout(refreshTimer)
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

  const copyEmail = async () => {
    await navigator.clipboard.writeText('luox6372@gmail.com')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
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
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="打开导航">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section className="hero" id="home" ref={heroRef}>
        <div className="hero-stage">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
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
            <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="打开导航">
              {menuOpen ? <X /> : <Menu />}
            </button>
          </header>

          <div className="hero-content shell">
            <div className="hero-editorial">
              <h1>AI TRAINER</h1>

              <p className="hero-microcopy">
                罗鑫 / AI 训练师<br />
                视频数据质检 · 文本能力评测 · BAD CASE
              </p>

              <div className="hero-metric">
                <span>/// TENCENT HUNYUAN</span>
                <strong>02</strong>
                <p>真实项目质检经验</p>
              </div>

              <a className="hero-project-cta" href="#work">
                <span>查看精选项目</span>
                <ArrowUpRight size={18} />
              </a>

              <div className="hero-manifesto">
                <b>LX.</b>
                <h2><span>训练</span>不只是标注，<br />更是判断。</h2>
                <p>TRAINING IS NOT JUST LABELING.</p>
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
        <Suspense fallback={null}>
          <div className="grainient-backdrop" aria-hidden="true">
            <Grainient
              color1="#395a08"
              color2="#000000"
              color3="#12505b"
              timeSpeed={0.16}
              warpStrength={0.7}
              warpFrequency={4.4}
              warpSpeed={1.1}
              warpAmplitude={68}
              blendAngle={-12}
              blendSoftness={0.12}
              rotationAmount={320}
              noiseScale={1.7}
              grainAmount={0.07}
              grainScale={2.2}
              contrast={1.25}
              gamma={0.9}
              saturation={0.68}
              centerX={0.05}
              zoom={0.96}
            />
          </div>
        </Suspense>
      )}

      <section className="about section shell" id="about">
        <div className="section-index">/ 01</div>
        <div className="section-ghost-title" aria-hidden="true">ABOUT</div>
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
              <img className="portrait-photo" src={assetPath('luoxin-portrait.webp')} alt="罗鑫个人形象照" />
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
              <div><span>教育</span><b>攀枝花学院 · 本科在读</b></div>
              <div><span>经历</span><b>腾讯 · AI 训练师实习生</b></div>
              <div><span>状态</span><b className="available"><i />可到岗</b></div>
            </div>
            <div className="mini-contact">
              <Mail size={17} />
              <a href="mailto:luox6372@gmail.com">luox6372@gmail.com</a>
              <button onClick={copyEmail} aria-label="复制邮箱">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
          </div>
          </BorderGlow>
        </div>

        <BorderGlow
          className="metrics-glow"
          edgeSensitivity={24}
          glowColor="84 100 62"
          backgroundColor="#080b0b"
          borderRadius={0}
          glowRadius={24}
          glowIntensity={0.62}
          coneSpread={32}
          colors={['#c8ff40', '#12505b', '#dfe7df']}
          fillOpacity={0.08}
        >
        <div className="metrics">
          <div><strong>02</strong><span>腾讯混元项目</span></div>
          <div><strong>02</strong><span>视频 / 文本数据形态</span></div>
          <div><strong>04</strong><span>质量闭环节点</span></div>
          <div><strong>04</strong><span>能力方向覆盖</span></div>
        </div>
        </BorderGlow>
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
            <p>TENCENT / 腾讯</p>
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
                      src={project.image}
                      alt={`${project.title}项目视觉`}
                      width="1672"
                      height="941"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                    <div className="project-index">{project.index} / {String(projects.length).padStart(2, '0')}</div>
                    <div className="project-type">{project.kind}</div>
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
                  <p className="project-desc">{project.description}</p>
                  <div className="project-process">
                    <p>PROJECT FLOW</p>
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
                    <span>OUTPUT</span>
                    <p>{project.result}</p>
                  </div>
                  <div className="project-footer">
                    <ul className="project-stats">
                      {project.stats.map((stat) => (
                        <li key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></li>
                      ))}
                    </ul>
                    <button className="project-arrow" aria-label={`查看${project.title}`}>
                      <ArrowUpRight />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="abilities section shell" id="ability">
        <div className="section-index">/ 04</div>
        <div className="section-ghost-title" aria-hidden="true">ABILITIES</div>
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
          <span>TOOLS /</span>
          <div>Vibe Coding</div><i />
          <div>Agent</div><i />
          <div>AIGC Workflow</div><i />
          <div>LoRA</div><i />
          <div>Data Visualization</div><i />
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
            <p>如果你正在寻找一位</p>
            <h2>认真训练 AI 的人，<br />我们聊聊。</h2>
          </div>
          <a className="email-link" href="mailto:luox6372@gmail.com">
            <span>luox6372@gmail.com</span>
            <ArrowUpRight />
          </a>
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
