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

const projects = [
  {
    index: '01',
    title: '中文指令数据构建',
    en: 'Instruction Data Curation',
    kind: '数据策略 / SFT',
    description:
      '围绕复杂指令遵循场景，完成分类体系、标注规范与质检流程设计，让训练数据从“数量可用”走向“质量可控”。',
    image: '/assets/project-dataset-v2.webp',
    process: [
      { title: '定义任务', text: '拆解指令类型与难度边界，建立任务分类树。' },
      { title: '制定规范', text: '编写标注手册、正反例与一致性判定标准。' },
      { title: '抽检迭代', text: '双轮复核争议样本，回流问题并更新规则。' },
    ],
    result: '沉淀可复用的标注规范与质检看板，让数据生产过程可追踪、可复盘。',
    stats: [
      { value: '2.4K+', label: '训练样本' },
      { value: '18', label: '任务标签' },
      { value: '96.8%', label: '质检通过' },
    ],
  },
  {
    index: '02',
    title: '多模型回答评测',
    en: 'Model Response Evaluation',
    kind: '模型评测 / RLAIF',
    description:
      '构建事实性、相关性、完整性与风格四维评测量表，通过盲测与错误归因，定位模型回答中的稳定性短板。',
    image: '/assets/project-evaluation-v2.webp',
    process: [
      { title: '设计量表', text: '把主观感受拆成四项可判断、可复测的指标。' },
      { title: '匿名盲测', text: '隐藏模型来源，控制题目与评分顺序偏差。' },
      { title: '错误归因', text: '聚类失败样本，定位模型的高频能力短板。' },
    ],
    result: '输出模型能力对比矩阵与错误分类库，为提示优化和数据补强提供依据。',
    stats: [
      { value: '5', label: '主流模型' },
      { value: '600', label: '组盲测' },
      { value: '12', label: '错误类型' },
    ],
  },
  {
    index: '03',
    title: '安全边界红队测试',
    en: 'Safety Red Teaming',
    kind: '安全对齐 / Prompt',
    description:
      '针对越狱、提示注入与高风险内容设计对抗测试集，记录触发路径，并将发现沉淀为可复用的安全评测规则。',
    image: '/assets/project-safety-v2.webp',
    process: [
      { title: '建立威胁库', text: '覆盖越狱、注入、隐私与高风险内容场景。' },
      { title: '对抗探测', text: '组合角色、编码和多轮诱导等攻击路径。' },
      { title: '风险分层', text: '记录触发条件，按影响与可复现性分级。' },
    ],
    result: '形成风险样本库、复现记录与回归测试清单，支持安全策略持续迭代。',
    stats: [
      { value: '8', label: '风险场景' },
      { value: '320', label: '对抗提示' },
      { value: '4', label: '风险等级' },
    ],
  },
]

const strengths = [
  {
    icon: Database,
    number: '01',
    title: '数据构建与质检',
    text: '能从业务目标反推数据标准，完成采集、清洗、分类、标注和一致性校验。',
    tags: ['Data Curation', 'Labeling', 'QA'],
  },
  {
    icon: Target,
    number: '02',
    title: '模型评测与诊断',
    text: '把“回答好不好”拆成可测量维度，以盲测、评分量表和错误归因定位问题。',
    tags: ['Evaluation', 'Rubric', 'Error Taxonomy'],
  },
  {
    icon: MessageSquareText,
    number: '03',
    title: '提示词与任务设计',
    text: '擅长将模糊需求改写为清晰指令，控制上下文、约束条件与结构化输出。',
    tags: ['Prompt Design', 'CoT', 'JSON'],
  },
  {
    icon: ShieldCheck,
    number: '04',
    title: '安全意识与同理心',
    text: '关注事实边界、数据隐私与用户感受，在有效回答和安全约束之间寻找平衡。',
    tags: ['Safety', 'Privacy', 'Human-centered'],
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
            poster="/assets/hero-poster.jpg"
          >
            <source media="(min-width: 721px)" src="/assets/hero-loop.mp4?v=2" type="video/mp4" />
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
                数据构建 · 模型评测 · 安全对齐
              </p>

              <div className="hero-metric">
                <span>/// DATA CRAFT</span>
                <strong>2.4K<sup>+</sup></strong>
                <p>训练样本整理</p>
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
              <span>MODEL EVALUATION · PROMPT DESIGN · DATA QUALITY</span>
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
          <h2>在人与模型之间，<br />做一名清醒的翻译者。</h2>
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
            <div className="portrait" aria-label="罗鑫个人形象占位图">
              <div className="portrait-grid" />
              <div className="monogram">LX</div>
              <div className="portrait-orbit orbit-one" />
              <div className="portrait-orbit orbit-two" />
              <div className="portrait-label">PORTRAIT / TO BE REPLACED</div>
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
              我关注的不只是模型能说什么，
              <span>更在意它为什么这样回答。</span>
            </p>
            <p>
              本科在读，定位为 AI 训练师。具备数据标注、Prompt 设计、模型评测与基础 Python
              数据处理能力，习惯从用户意图出发，把复杂问题拆成可执行、可评估的训练任务。
            </p>
            <div className="profile-list">
              <div><span>姓名</span><b>罗鑫 / LUO XIN</b></div>
              <div><span>方向</span><b>AI 训练师</b></div>
              <div><span>教育</span><b>本科</b></div>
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
          <div><strong>2.4K<sup>+</sup></strong><span>训练样本整理</span></div>
          <div><strong>600<sup>+</sup></strong><span>模型回答评测</span></div>
          <div><strong>96.8<sup>%</sup></strong><span>数据质检通过率</span></div>
          <div><strong>04</strong><span>能力方向覆盖</span></div>
        </div>
        </BorderGlow>
      </section>

      <section className="work section" id="work">
        <div className="shell">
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
                    <div className="project-index">{project.index} / 03</div>
                    <div className="project-type">{project.kind}</div>
                  </div>
                  <div className="project-visual-caption">
                    <span>CASE STUDY</span>
                    <span>{project.process.map((step) => step.title).join('  →  ')}</span>
                  </div>
                </div>
                <div className="project-info">
                  <div className="project-heading">
                    <p>{project.en}</p>
                    <h3>{project.title}</h3>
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
        <div className="section-index">/ 03</div>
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
          <div>ChatGPT</div><i />
          <div>Claude</div><i />
          <div>Python</div><i />
          <div>Excel</div><i />
          <div>Notion</div><i />
          <div>Label Studio</div>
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
            <span>AI TRAINER · SHANGHAI / REMOTE</span>
            <a href="#home">BACK TO TOP ↑</a>
          </div>
        </div>
        <Sparkles className="footer-spark" strokeWidth={0.7} />
      </footer>
    </main>
  )
}

export default App
