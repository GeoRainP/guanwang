// ============================================================
// GeoRainLauncher Official Website – Interactive Script
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('navbar')
  let lastScroll = 0
  
  window.addEventListener('scroll', () => {
    const s = window.scrollY
    navbar.classList.toggle('scrolled', s > 40)
    lastScroll = s
  }, { passive: true })

  // ---- Mobile nav toggle ----
  const toggle = document.getElementById('navToggle')
  const navLinks = document.querySelector('.nav-links')
  
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const open = toggle.classList.toggle('open')
      toggle.querySelectorAll('span')[1].style.opacity = open ? '0' : ''
      toggle.style.alignItems = open ? 'center' : ''
    })
  }

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll('section[id]')
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]')

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120
    sections.forEach(sec => {
      const top = sec.offsetTop, h = sec.offsetHeight, id = sec.id
      if (scrollY >= top && scrollY < top + h) {
        navAnchors.forEach(a => { a.classList.toggle('active', a.getAttribute('href') === '#' + id) })
      }
    })
  }, { passive: true })

  // ---- Typing animation ----
  const typedEl = document.getElementById('typedText')
  const words = ['GeoRainLauncher', '一键启动', '智能管理', '便携免安装']
  let wi = 0, ci = 0, deleting = false

  function type() {
    if (!typedEl) return
    const word = words[wi]
    if (!deleting) {
      typedEl.textContent = word.substring(0, ++ci)
      if (ci === word.length) { deleting = true; setTimeout(type, 1800); return }
    } else {
      typedEl.textContent = word.substring(0, --ci)
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length }
    }
    setTimeout(type, deleting ? 50 : 100)
  }
  setTimeout(type, 800)

  // ---- Counter animation ----
  const statNums = document.querySelectorAll('.stat-num[data-target]')
  
  function animateCounters() {
    statNums.forEach(el => {
      const target = parseInt(el.dataset.target)
      const duration = 1800
      const start = performance.now()
      
      function tick(now) {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        el.textContent = Math.round(target * eased)
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
  }

  // Trigger counters when hero is visible
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounters(); counterObs.disconnect() } })
  }, { threshold: .5 })
  const heroStats = document.querySelector('.hero-stats')
  if (heroStats) counterObs.observe(heroStats)

  // ---- Particle system ----
  const particleContainer = document.getElementById('heroParticles')
  if (particleContainer) {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.left = Math.random() * 100 + '%'
      p.style.top = Math.random() * 60 + 40 + '%'
      p.style.animationDuration = (4 + Math.random() * 6) + 's'
      p.style.animationDelay = Math.random() * 5 + 's'
      p.style.width = (1 + Math.random() * 2) + 'px'
      p.style.height = p.style.width
      particleContainer.appendChild(p)
    }
  }

  // ---- AOS-like scroll reveal ----
  const aosEls = document.querySelectorAll('[data-aos]')
  if (aosEls.length > 0) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0
          setTimeout(() => entry.target.classList.add('aos-animate'), parseInt(delay))
          revealObserver.unobserve(entry.target)
        }
      })
    }, { threshold: .15, rootMargin: '0px 0px -40px 0px' })
    
    aosEls.forEach(el => revealObserver.observe(el))
  }

  // ---- Download button ripple effect ----
  const dlBtn = document.getElementById('downloadBtn')
  if (dlBtn) {
    dlBtn.addEventListener('click', function(e) {
      const r = this.getBoundingClientRect()
      const d = document.createElement('span')
      d.style.cssText = `position:absolute;border-radius:50%;background:rgba(255,255,255,.25);transform:scale(0);animation:.6s ease-out ripple;width:${Math.max(r.width,r.height)*2}px;height:${Math.max(r.width,r.height)*2}px;left:${e.clientX-r.left-Math.max(r.width,r.height)}px;top:${e.clientY-r.top-Math.max(r.width,r.height)}px;pointer-events:none`
      this.style.position = 'relative'; this.style.overflow = 'hidden'
      this.appendChild(d)
      setTimeout(() => d.remove(), 600)
    })

    // Add ripple keyframe dynamically
    if (!document.querySelector('#ripple-style')) {
      const style = document.createElement('style'); style.id = 'ripple-style'
      style.textContent = '@keyframes ripple{to{transform:scale(1);opacity:0}}'
      document.head.appendChild(style)
    }
  }

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault()
      const targetId = anchor.getAttribute('href').slice(1)
      const target = document.getElementById(targetId)
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  })

  console.log('%c GeoRainLauncher Official Website ', 'background:#22d3ee;color:#0c0e14;padding:6px 12px;border-radius:4px;font-weight:bold;')
})
