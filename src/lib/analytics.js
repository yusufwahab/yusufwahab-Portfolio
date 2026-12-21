// Visitor counts and feature use, through Umami (no cookies).
// Does nothing unless VITE_UMAMI_WEBSITE_ID is set. Never send what a visitor typed or said.
const ID = import.meta.env.VITE_UMAMI_WEBSITE_ID
const waiting = [] // events that happen before the script has loaded

export function track(name, data) {
  if (!ID) return
  if (window.umami) window.umami.track(name, data)
  else if (waiting.length < 20) waiting.push([name, data])
}

// Links are counted in one place, so new ones are covered without extra code.
function countLink(e) {
  const link = e.target.closest?.('a[href]')
  if (!link) return
  const url = new URL(link.href, window.location.href)
  if (url.pathname.endsWith('.pdf')) track('cv-download')
  else if (url.protocol === 'mailto:') track('outbound-link', { to: 'email' })
  else if (url.host && url.host !== window.location.host) track('outbound-link', { to: url.host + url.pathname.replace(/\/$/, '') })
}

export function startAnalytics() {
  if (!ID) return
  const script = document.createElement('script')
  script.defer = true
  script.src = 'https://cloud.umami.is/script.js'
  script.dataset.websiteId = ID
  script.dataset.domains = 'abdulwahab.yabvil.com' // keeps local testing out of the numbers
  script.onload = () => waiting.splice(0).forEach(([name, data]) => window.umami?.track(name, data))
  document.head.append(script)
  document.addEventListener('click', countLink, true)
}
