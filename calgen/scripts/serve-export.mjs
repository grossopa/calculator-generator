import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const basePath = '/calc'
const root = resolve(fileURLToPath(new URL('../out/', import.meta.url)))
const port = Number(process.env.PORT) || 4173

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
}

createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)

  if (pathname === basePath) {
    res.writeHead(308, { Location: `${basePath}/` })
    res.end()
    return
  }
  if (!pathname.startsWith(`${basePath}/`)) {
    res.writeHead(404)
    res.end('Not found')
    return
  }

  const relativePath = pathname.slice(basePath.length + 1) || 'index.html'
  let file = resolve(join(root, relativePath))
  if (file !== root && !file.startsWith(root + sep)) {
    res.writeHead(403)
    res.end('Forbidden')
    return
  }
  if (existsSync(file) && statSync(file).isDirectory()) {
    file = join(file, 'index.html')
  }
  if (!existsSync(file)) {
    res.writeHead(404)
    res.end('Not found')
    return
  }

  res.writeHead(200, { 'Content-Type': contentTypes[extname(file)] || 'application/octet-stream' })
  createReadStream(file).pipe(res)
}).listen(port, '127.0.0.1', () => {
  console.log(`calgen static preview: http://localhost:${port}${basePath}/`)
})