/**
 * Server entry used only at build time (scripts/prerender.mjs) to turn the marketing pages into plain HTML,
 * so search engines and link previews see real content. The browser still starts the app from main.tsx.
 */
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { AuthProvider } from './contexts/AuthContext'
import { AppRoutes } from './routes/AppRoutes'

export { pages } from './marketing/content/pages'
export { site } from './marketing/content/site'

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </StaticRouter>,
  )
}
