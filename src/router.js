import { renderKalender } from './pages/Kalender.js'
import { renderKinder } from './pages/Kinder.js'
import { renderMonatsbericht } from './pages/Monatsbericht.js'

const routes = {
  '/': renderKalender,
  '/kinder': renderKinder,
  '/monatsbericht': renderMonatsbericht,
}

export function navigate(path) {
  history.pushState({}, '', path)
  render(path)
}

function render(path) {
  const app = document.getElementById('app')
  const fn = routes[path] ?? renderKalender
  app.innerHTML = ''
  fn(app)
}

export function router() {
  window.addEventListener('popstate', () => render(location.pathname))
  render(location.pathname)
}
