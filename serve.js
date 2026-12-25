const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8'
}

http.createServer((req, res) => {
  let pathname
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  } catch {
    res.writeHead(400).end()
    return
  }
  let file = path.resolve(__dirname, '.' + pathname)
  if (!file.startsWith(__dirname + path.sep) && file !== __dirname) {
    res.writeHead(404).end()
    return
  }
  if (pathname.endsWith('/')) file = path.join(file, 'index.html')
  fs.readFile(file, (error, data) => {
    if (error) {
      res.writeHead(404).end('Page not found')
      return
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' })
    res.end(data)
  })
}).listen(5500, '127.0.0.1', () => {
  console.log('Elitech website running at http://127.0.0.1:5500/')
})
