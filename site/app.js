(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  // Language: English is the default; Russian is opt-in per visitor (?lang=ru works too).
  const RU = {
    "nav.install": "Установка",
    "nav.features": "Что внутри",
    "nav.lodger": "Жилец",
    "nav.prompts": "Промпты",
    "nav.hash": "SHA-256",
    "hero.hint": "жилец в Y · наведи курсор",
    "hero.title": 'Промпт <span class="acc">III</span> —<br>в каждом проекте.',
    "hero.lead": "Патченый Codzy: TUI/CLI, desktop GUI, глобальные III-промпты и агенты, 17 prompt packs, ручной WARP-бар. Один файл — и рабочее место готово.",
    "cta.download": "Скачать Codzy",
    "cta.download.small": "165 МБ · .run · Linux x86_64",
    "cta.prompts": "III-промпты",
    "cta.prompts.small": "38 КБ · tar.gz",
    "hero.meta.hash": "<code>sha256</code> в разделе ниже",
    "ticker.global": "ГЛОБАЛЬНЫЕ ПРОМПТЫ",
    "ticker.packs": "17 ПАКОВ",
    "ticker.agents": "6 АГЕНТОВ",
    "ticker.warp": "РУЧНОЙ WARP",
    "ticker.deepseek": "DEEPSEEK ГОТОВ",
    "ticker.lodger": "ЖИЛЕЦ В Y",
    "stats.packs": "prompt packs",
    "stats.agents": "глобальных агентов",
    "stats.interfaces": "интерфейса: TUI + GUI",
    "stats.install": "файл установки",
    "install.title": "Установка",
    "install.lead": "Self-extracting <code>.run</code>. Ставит бинарники в <code>~/.local/bin</code>, скрипты в <code>~/.local/share/opencode</code>, промпты — в <code>~/.config/opencode</code>.",
    "install.note.warp": "не ставить Cloudflare WARP (потом можно из бара).",
    "install.note.official": "не трогать официальный <code>opencode-desktop-bin</code>.",
    "install.foot": "self-extracting · Linux x86_64 · 165 МБ",
    "features.title": "Что внутри",
    "features.lead": "Один установщик, два интерфейса и глобальный III-промпт, который работает в любой папке.",
    "feat.tui": "<code>codzy</code> — интерфейс с баром (<code>alt+r</code>), вкладкой промптов (<code>alt+p</code>, <code>/prompts</code>) и ручной ротацией WARP.",
    "feat.gui": "<code>codzy-desktop</code> с баром над полем ввода, окном Prompt packs и пунктом меню «Codzy».",
    "feat.packs": "17 паков III Desk: <code>system</code>, <code>agents</code>, <code>rule-*</code>. Включённые пишутся в глобальный <code>AGENTS.md</code>.",
    "feat.agents.t": "Глобальные агенты",
    "feat.agents": "<code>build</code>, <code>plan</code>, <code>general</code>, <code>explore</code>, <code>iii</code>, <code>iii-heavy</code> получают <code>system.md</code> в любом проекте — даже без <code>.opencode/</code>.",
    "feat.lodger.t": "Жилец в Y",
    "feat.lodger": 'Маленькие глаза в последней букве wordmark\'а. Следят за курсором, а в десктопе прячут за собой pin-board и Brick Breaker. <a href="#egg">показать ↓</a>',
    "feat.warp.t": "WARP-бар",
    "feat.warp": "Ручной on/off и <b>Rotate now</b>. Авторотация выключена по умолчанию; обновления тянут только изменённое по <code>manifest.tsv</code>.",
    "egg.label": "// жилец",
    "egg.hint": "наведи · кликни",
    "egg.title": 'Жилец живёт<br>в букве <span class="acc2">Y</span>',
    "egg.body": "Глаза выглядывают, когда курсор рядом, и следят за ним. В новой сессии десктопа можно потянуть за Y — буквы рассыпаются в 800-пиновый 3D-борд, а жильца можно уронить на композер и сыграть в Brick Breaker.",
    "egg.note": "На сайте он тоже здесь — наведи на Y или кликни.",
    "egg.chip1": "следит за курсором",
    "egg.chip3": "800 пинов",
    "egg.chip5": "только desktop GUI",
    "prompts.title": "Если Codzy уже стоит",
    "prompts.lead": "Отдельный архив на 38 КБ: паки, <code>prompt-packs.sh</code> и установщик, который пересобирает глобальные <code>AGENTS.md</code> и agent-файлы.",
    "prompts.tick1": "<code>prompt-packs/</code> — 17 паков: system, agents, rule-*",
    "prompts.tick2": "<code>prompt-packs.sh</code> — sync <code>AGENTS.md</code> и agent-файлов",
    "prompts.tick3": "<code>install-iii.sh</code> — установка одной командой",
    "hash.lead": "Сверь перед запуском: <code>sha256sum codzy-installer.run</code>.",
    "hash.meta.installer": "165 МБ · .run",
    "hash.meta.prompts": "38 КБ · tar.gz",
    "footer.top": "наверх ↑",
  }

  const META = {
    en: {
      title: "Codzy — III desk build",
      description: "Codzy: patched CLI/TUI and desktop GUI with global III prompts, 17 prompt packs, a manual WARP bar and a lodger living in the letter Y.",
      ogDescription: "The III prompt in every project: TUI/CLI, desktop GUI, global agents, prompt packs and a manual WARP bar.",
    },
    ru: {
      title: "Codzy — сборка III desk",
      description: "Codzy: патченый CLI/TUI и desktop GUI с глобальными III-промптами, 17 prompt packs, ручным WARP-баром и жильцом в букве Y.",
      ogDescription: "Промпт III в каждом проекте: TUI/CLI, desktop GUI, глобальные агенты, prompt packs и ручной WARP-бар.",
    },
  }

  const translatable = Array.from(document.querySelectorAll("[data-i18n]")).map((el) => ({
    el,
    key: el.dataset.i18n,
    en: el.innerHTML,
  }))
  const metaDesc = document.querySelector('meta[name="description"]')
  const metaOgDesc = document.querySelector('meta[property="og:description"]')
  const langButtons = Array.from(document.querySelectorAll(".lang-switch button"))

  const applyLang = (lang, remember) => {
    const ru = lang === "ru"
    for (const item of translatable) {
      const value = ru ? RU[item.key] : undefined
      item.el.innerHTML = value === undefined ? item.en : value
    }
    const meta = ru ? META.ru : META.en
    document.documentElement.lang = ru ? "ru" : "en"
    document.title = meta.title
    if (metaDesc) metaDesc.setAttribute("content", meta.description)
    if (metaOgDesc) metaOgDesc.setAttribute("content", meta.ogDescription)
    for (const button of langButtons) {
      const active = button.dataset.lang === (ru ? "ru" : "en")
      button.classList.toggle("is-active", active)
      button.setAttribute("aria-pressed", active ? "true" : "false")
    }
    if (remember) {
      try { localStorage.setItem("codzy.lang", ru ? "ru" : "en") } catch (_) {}
    }
  }

  const queryLang = new URLSearchParams(location.search).get("lang")
  let savedLang = null
  try { savedLang = localStorage.getItem("codzy.lang") } catch (_) {}
  applyLang(
    queryLang === "ru" || queryLang === "en" ? queryLang : savedLang === "ru" ? "ru" : "en",
    false,
  )
  for (const button of langButtons) {
    button.addEventListener("click", () => {
      applyLang(button.dataset.lang === "ru" ? "ru" : "en", true)
    })
  }

  // Sticky nav border once the page moves.
  const header = document.querySelector(".nav-wrap")
  const setScrolled = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8)
  setScrolled()
  window.addEventListener("scroll", setScrolled, { passive: true })

  // Copy buttons: terminal commands and SHA-256 values.
  document.addEventListener("click", async (event) => {
    const btn = event.target.closest("[data-copy]")
    if (!btn) return
    const target = document.querySelector(btn.getAttribute("data-copy"))
    if (!target) return

    let text = target.innerText
    if (target.tagName === "PRE") text = text.replace(/^\$\s?/gm, "")
    text = text.trim()

    try {
      await navigator.clipboard.writeText(text)
    } catch (_) {
      const ta = document.createElement("textarea")
      ta.value = text
      ta.style.position = "fixed"
      ta.style.opacity = "0"
      document.body.appendChild(ta)
      ta.select()
      try { document.execCommand("copy") } catch (_) {}
      ta.remove()
    }

    const prev = btn.textContent
    btn.textContent = "copied"
    btn.classList.add("done")
    clearTimeout(btn._copyTimer)
    btn._copyTimer = setTimeout(() => {
      btn.textContent = prev
      btn.classList.remove("done")
    }, 1400)
  })

  // The lodger's eyes: look toward the pointer, blink, spark on click.
  const peeks = Array.from(document.querySelectorAll(".peek"))
    .map((el) => ({
      el,
      eyes: el.querySelector(".peek-eyes"),
      range: parseFloat(el.dataset.eyeRange || "1"),
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
    }))
    .filter((p) => p.eyes)

  const applyEyes = (p) => {
    p.eyes.setAttribute("transform", `translate(${p.x.toFixed(3)} ${p.y.toFixed(3)})`)
  }

  let rafId = 0
  const tick = () => {
    rafId = 0
    let active = false
    for (const p of peeks) {
      const dx = p.tx - p.x
      const dy = p.ty - p.y
      if (Math.abs(dx) < 0.004 && Math.abs(dy) < 0.004) {
        if (p.x !== p.tx || p.y !== p.ty) {
          p.x = p.tx
          p.y = p.ty
          applyEyes(p)
        }
        continue
      }
      p.x += dx * 0.16
      p.y += dy * 0.16
      applyEyes(p)
      active = true
    }
    if (active) rafId = requestAnimationFrame(tick)
  }
  const wake = () => { if (!rafId) rafId = requestAnimationFrame(tick) }

  const aim = (clientX, clientY) => {
    for (const p of peeks) {
      const r = p.el.getBoundingClientRect()
      if (!r.width || !r.height) continue
      const er = p.eyes.getBoundingClientRect()
      const cx = er.width || er.height ? er.left + er.width / 2 : r.left + r.width / 2
      const cy = er.width || er.height ? er.top + er.height / 2 : r.top + r.height / 2
      const nx = Math.max(-1, Math.min(1, (clientX - cx) / Math.max(140, r.width * 0.55)))
      const ny = Math.max(-1, Math.min(1, (clientY - cy) / Math.max(90, r.height * 0.9)))
      p.tx = nx * p.range
      p.ty = ny * p.range * 0.72
    }
    wake()
  }

  if (!reduced) {
    window.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return
      aim(event.clientX, event.clientY)
    }, { passive: true })

    const rest = () => {
      for (const p of peeks) { p.tx = 0; p.ty = 0 }
      wake()
    }
    document.documentElement.addEventListener("mouseleave", rest)
    window.addEventListener("blur", rest)
  }

  const blinkOnce = (p) => {
    if (p.el.classList.contains("blink")) return
    p.el.classList.add("blink")
    setTimeout(() => p.el.classList.remove("blink"), 130)
  }

  for (const p of peeks) {
    const schedule = () => {
      setTimeout(() => {
        blinkOnce(p)
        schedule()
      }, 2400 + Math.random() * 3600)
    }
    schedule()
  }

  const SPARK_COLORS = ["#63d2c8", "#ff9e64", "#dbe7f0", "#9fe8df"]
  const burst = (host, x, y, count = 14) => {
    if (reduced) return
    for (let i = 0; i < count; i++) {
      const s = document.createElement("i")
      s.className = "spark"
      s.style.left = x + "px"
      s.style.top = y + "px"
      s.style.background = SPARK_COLORS[i % SPARK_COLORS.length]
      if (i % 3 === 0) s.style.borderRadius = "50%"
      host.appendChild(s)
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5
      const dist = 26 + Math.random() * 46
      const dx = Math.cos(angle) * dist
      const dy = Math.sin(angle) * dist
      const anim = s.animate([
        { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2)`, opacity: 0 },
      ], { duration: 460 + Math.random() * 320, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" })
      anim.onfinish = () => s.remove()
    }
  }

  for (const p of peeks) {
    p.el.addEventListener("click", (event) => {
      const host = p.el.closest(".egg-stage") || p.el.closest(".wordmark-wrap")
      if (!host) return
      const r = host.getBoundingClientRect()
      burst(host, event.clientX - r.left, event.clientY - r.top)
      blinkOnce(p)
    })
  }
})()
