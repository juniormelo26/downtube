import { execFile } from 'child_process'
import { resolve } from 'path'

const url = process.argv[2]

if (!url) {
  console.log('Uso: node index.js <link-do-youtube>')
  process.exit(1)
}

const output = resolve(`video-${Date.now()}.%(ext)s`)

const args = [
  url,
  '-f', 'bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/best[height<=720][ext=mp4]',
  '-o', output,
  '--newline',
  '--no-playlist',
]

const proc = execFile('yt-dlp', args)

proc.stdout.on('data', (data) => {
  const line = data.toString().trim()
  const match = line.match(/\[download\]\s+([\d.]+)%/)
  if (match) {
    process.stdout.write(`\rBaixando... ${match[1]}%`)
  } else {
    console.log(line)
  }
})

proc.stderr.on('data', (data) => {
  const line = data.toString().trim()
  if (line) {
    const match = line.match(/\[download\]\s+([\d.]+)%/)
    if (match) {
      process.stdout.write(`\rBaixando... ${match[1]}%`)
    } else {
      console.log(line)
    }
  }
})

proc.on('close', (code) => {
  if (code === 0) {
    console.log('\nDownload concluído!')
  } else {
    console.error(`\nErro: yt-dlp saiu com código ${code}`)
  }
})
