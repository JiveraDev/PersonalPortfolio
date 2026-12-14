const themeToggle = document.querySelector('[data-theme-toggle]')
const themeKey = 'rivera-portfolio-theme'

function applyTheme(theme) {
  const documentTheme = document.documentElement.dataset
  documentTheme.theme = theme

  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  themeToggle.textContent = nextTheme === 'light' ? 'Light' : 'Dark'
  themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`)
}

if (themeToggle) {
  let savedTheme
  try {
    savedTheme = localStorage.getItem(themeKey)
  } catch {
    // The theme control still works when the browser restricts storage.
  }

  applyTheme(savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : document.documentElement.dataset.theme)
  themeToggle.hidden = false

  themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    applyTheme(nextTheme)
    try {
      localStorage.setItem(themeKey, nextTheme)
    } catch {
      // The current page can use the selected theme without persistence.
    }
  })
}

const dialog = document.querySelector('#screenshot-dialog')

if (dialog?.showModal) {
  const title = dialog.querySelector('h2')
  const preview = dialog.querySelector('img')

  for (const link of document.querySelectorAll('[data-screenshot]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return

      event.preventDefault()
      const figure = link.closest('figure')
      title.textContent = figure.querySelector('figcaption strong').textContent
      preview.alt = link.querySelector('img').alt
      preview.src = link.href
      dialog.showModal()
    })
  }
}

const skillsViewport = document.querySelector('[data-skills-viewport]')

if (skillsViewport) {
  const skillsTrack = skillsViewport.querySelector('.skills-track')
  const repeatedSkills = skillsTrack.firstElementChild.cloneNode(true)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

  repeatedSkills.setAttribute('aria-hidden', 'true')
  skillsTrack.append(repeatedSkills)

  function syncSkillsMotion() {
    const animated = !reducedMotion.matches
    skillsViewport.toggleAttribute('data-animated', animated)
    skillsViewport.tabIndex = animated ? -1 : 0
    repeatedSkills.hidden = !animated
  }

  syncSkillsMotion()
  reducedMotion.addEventListener('change', syncSkillsMotion)
}

const portfolioRoute = document.querySelector('[data-portfolio-route]')

function playHeaderEntrance(masthead) {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
  if (!motion.matches || window.scrollY > 0 || !['', '#top'].includes(window.location.hash)) return

  const entrance = document.createElement('div')
  entrance.className = 'header-entrance'
  entrance.setAttribute('aria-hidden', 'true')
  entrance.inert = true

  const animatedMasthead = masthead.cloneNode(true)
  animatedMasthead.removeAttribute('data-portfolio-route')
  animatedMasthead.classList.add('entrance-masthead')

  const mark = document.createElement('span')
  mark.className = 'entrance-mark'
  mark.textContent = masthead.querySelector('.masthead-logo span').textContent
  animatedMasthead.append(mark)
  entrance.append(animatedMasthead)

  const listeners = new AbortController()
  const options = { signal: listeners.signal }

  function finish() {
    entrance.remove()
    listeners.abort()
  }

  function skip() {
    delete document.body.dataset.headerEntrance
    finish()
  }

  entrance.addEventListener('animationend', (event) => {
    if (event.target === entrance) finish()
  }, options)

  for (const event of ['pointerdown', 'focusin', 'scroll', 'pagehide']) {
    window.addEventListener(event, skip, { ...options, passive: true })
  }
  motion.addEventListener('change', skip, options)

  document.body.dataset.headerEntrance = ''
  document.body.append(entrance)
}

if (portfolioRoute) {
  playHeaderEntrance(portfolioRoute)

  const header = portfolioRoute.closest('header')
  const routeLinks = new Map([...portfolioRoute.querySelectorAll('.checkpoint')]
    .map((link) => [link.hash.slice(1), link]))
  const checkpoints = [...document.querySelectorAll('main section[id]')]
    .filter((section) => routeLinks.has(section.id))
    .map((section) => ({ link: routeLinks.get(section.id), section }))
  const progressKey = 'rivera-portfolio-checkpoints'
  const explored = new Set()
  let currentCheckpoint
  let frameQueued = false

  try {
    const savedIds = sessionStorage.getItem(progressKey)?.split(',') ?? []
    for (const checkpoint of checkpoints) {
      if (savedIds.includes(checkpoint.section.id)) explored.add(checkpoint)
    }
  } catch {
    // Progress can still be tracked for the current page.
  }

  function showProgress() {
    for (const { link } of explored) link.dataset.explored = ''
  }

  function updateCheckpoint() {
    frameQueued = false
    const viewport = document.documentElement
    const guide = Math.max(header.getBoundingClientRect().bottom + 24, viewport.clientHeight * 0.35)
    const atBottom = window.scrollY > 0 && window.scrollY + viewport.clientHeight >= viewport.scrollHeight - 2
    const checkpoint = atBottom
      ? checkpoints.at(-1)
      : checkpoints.findLast(({ section }) => section.getBoundingClientRect().top <= guide)

    if (currentCheckpoint === checkpoint) return
    currentCheckpoint?.link.removeAttribute('aria-current')
    currentCheckpoint = checkpoint
    if (!checkpoint) return

    checkpoint.link.setAttribute('aria-current', 'location')
    if (explored.has(checkpoint)) return

    explored.add(checkpoint)
    showProgress()
    try {
      sessionStorage.setItem(progressKey, [...explored].map(({ section }) => section.id).join(','))
    } catch {
      // The on-page progress indicator remains available.
    }
  }

  function queueCheckpointUpdate() {
    if (frameQueued) return
    frameQueued = true
    requestAnimationFrame(updateCheckpoint)
  }

  showProgress()
  window.addEventListener('scroll', queueCheckpointUpdate, { passive: true })
  window.addEventListener('resize', queueCheckpointUpdate)
  window.addEventListener('pageshow', queueCheckpointUpdate)
  queueCheckpointUpdate()
}
