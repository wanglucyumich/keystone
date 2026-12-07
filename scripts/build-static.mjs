// Builds the static copy of Keystone that GitHub Pages hosts (website + installable app).
// It uses the same source code as the Figma site; only the server parts are left out:
// live translation into other languages and the Payload admin need a server.
//
//   node scripts/build-static.mjs            -> out-static/   (served at /keystone)
//   BASE_PATH= node scripts/build-static.mjs -> out-static/   (served at the domain root)
//
// GitHub Actions runs this on every push to main (.github/workflows/pages.yml), so the
// demo site always matches the code.

import { execSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const basePath = process.env.BASE_PATH ?? '/keystone'
// Build in a scratch folder next to the code, sharing the installed node_modules.
const work = path.join(root, '.static-build')
const skip = new Set(['.git', 'node_modules', '.next', 'out', 'out-static', '.static-build'])
rmSync(work, { recursive: true, force: true })
mkdirSync(work)
const modules = realpathSync(path.join(root, 'node_modules'))

/** Turbopack only compiles files under its root, which must include node_modules. */
function commonAncestor(a, b) {
  const partsA = a.split(path.sep)
  const partsB = b.split(path.sep)
  let i = 0
  while (i < partsA.length && i < partsB.length && partsA[i] === partsB[i]) i++
  return partsA.slice(0, i).join(path.sep) || path.sep
}

for (const name of readdirSync(root)) {
  if (!skip.has(name)) cpSync(path.join(root, name), path.join(work, name), { recursive: true })
}
symlinkSync(modules, path.join(work, 'node_modules'), 'dir')

// Server-only parts.
for (const dir of ['src/app/(payload)', 'src/app/(frontend)/keystone-api', 'src/app/(frontend)/.figma']) {
  rmSync(path.join(work, dir), { recursive: true, force: true })
}

writeFileSync(
  path.join(work, 'next.config.ts'),
  `import type { NextConfig } from 'next'
const nextConfig: NextConfig = {
  output: 'export',
  basePath: ${JSON.stringify(basePath)},
  trailingSlash: true,
  images: { unoptimized: true },
  typescript: { ignoreBuildErrors: true },
  turbopack: { root: ${JSON.stringify(commonAncestor(work, modules))} },
}
export default nextConfig
`,
)

try {
  execSync('npx next build', {
  cwd: work,
  stdio: 'inherit',
  env: {
    ...process.env,
    NEXT_PUBLIC_STATIC_SITE: 'true',
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_TELEMETRY_DISABLED: '1',
  },
  })
} catch (error) {
  // Next.js can exit with an upgrade reminder after the site has already been written.
  // Keep the output only if the build itself finished.
  if (!existsSync(path.join(work, 'out', 'index.html'))) throw error
  console.warn('next build exited with a warning after writing the site; continuing.')
}

const output = path.join(root, 'out-static')
rmSync(output, { recursive: true, force: true })
cpSync(path.join(work, 'out'), output, { recursive: true })
writeFileSync(path.join(output, '.nojekyll'), '')
if (!existsSync(path.join(output, 'index.html'))) throw new Error('Static build did not produce index.html')
rmSync(work, { recursive: true, force: true })
console.log(`Static site written to out-static/ (base path "${basePath || '/'}")`)
