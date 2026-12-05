export function scrollToSection(event, id) {
  event?.preventDefault()
  document.getElementById(id)?.scrollIntoView({ block: 'start' })
  window.history.replaceState(null, '', `#${id}`)
}
