const fs = require('node:fs/promises')
const path = require('node:path')
const { compile } = require('tailwindcss')

async function build() {
  const directory = __dirname
  const stylesheet = await fs.readFile(path.join(directory, 'styles.css'), 'utf8')
  const compiler = await compile(stylesheet, {
    base: directory,
    async loadStylesheet(id, base) {
      const filename = id === 'tailwindcss'
        ? require.resolve('tailwindcss/index.css')
        : path.resolve(base, id)
      const content = await fs.readFile(filename, 'utf8')
      return { path: filename, base: path.dirname(filename), content }
    },
  })

  const files = (await fs.readdir(directory)).filter((file) => file.endsWith('.html'))
  const pages = await Promise.all(files.map((file) => fs.readFile(path.join(directory, file), 'utf8')))
  const candidates = new Set()

  for (const page of pages) {
    for (const [, classList] of page.matchAll(/\bclass=["']([^"']+)["']/g)) {
      for (const name of classList.split(/\s+/)) candidates.add(name)
    }
  }

  await fs.writeFile(path.join(directory, 'portfolio.css'), compiler.build([...candidates]))
}

build().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
