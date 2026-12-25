import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

function axvynVideosPlugin() {
  const videosDir = path.resolve(__dirname, 'Videos')

  return {
    name: 'axvyn-videos-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = req.url ? req.url.split('?')[0] : ''
        if (urlPath.startsWith('/Videos/') || urlPath.startsWith('/videos/')) {
          const rawFileName = urlPath.replace(/^\/(Videos|videos)\//, '')
          const decodedFileName = decodeURIComponent(rawFileName)
          const filePath = path.join(videosDir, decodedFileName)

          // Ensure file is within videosDir and exists
          const normalizedPath = path.normalize(filePath)
          if (!normalizedPath.startsWith(videosDir) || !fs.existsSync(normalizedPath)) {
            return next()
          }

          const stat = fs.statSync(normalizedPath)
          if (!stat.isFile()) {
            return next()
          }

          const fileSize = stat.size
          const range = req.headers.range

          if (range) {
            // Handle HTTP 206 Partial Content for smooth streaming & scrubbing
            const parts = range.replace(/bytes=/, '').split('-')
            const start = parseInt(parts[0], 10)
            const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1

            if (start >= fileSize || end >= fileSize) {
              res.writeHead(416, {
                'Content-Range': `bytes */${fileSize}`,
              })
              return res.end()
            }

            const chunksize = end - start + 1
            const fileStream = fs.createReadStream(normalizedPath, { start, end })

            res.writeHead(206, {
              'Content-Range': `bytes ${start}-${end}/${fileSize}`,
              'Accept-Ranges': 'bytes',
              'Content-Length': chunksize,
              'Content-Type': 'video/mp4',
            })
            fileStream.pipe(res)
          } else {
            // Full video stream
            res.writeHead(200, {
              'Content-Length': fileSize,
              'Content-Type': 'video/mp4',
              'Accept-Ranges': 'bytes',
            })
            fs.createReadStream(normalizedPath).pipe(res)
          }
          return
        }
        next()
      })
    },
    closeBundle() {
      // Automatically copy Videos to dist/Videos during build for Vercel deployment
      const distVideosDir = path.resolve(__dirname, 'dist', 'Videos')
      if (fs.existsSync(videosDir)) {
        if (!fs.existsSync(distVideosDir)) {
          fs.mkdirSync(distVideosDir, { recursive: true })
        }
        fs.cpSync(videosDir, distVideosDir, { recursive: true })
        console.log(`[axvyn-videos] Successfully bundled Videos into dist/Videos for Vercel.`)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), axvynVideosPlugin()],
  server: {
    port: 3000,
    host: true,
  },
})


