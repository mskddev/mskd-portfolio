import { readdir, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('..', import.meta.url))
const musicDir = join(rootDir, 'public', 'music')
const outputFile = join(musicDir, 'playlist.json')
const audioExtensions = new Set(['.mp3', '.m4a', '.flac', '.wav', '.ogg'])

const slugToLabel = (value) =>
  value
    .split(/[-_]+/g)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

const walk = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true })
  const results = []

  for (const entry of entries) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...await walk(fullPath))
      continue
    }

    const ext = entry.name.slice(entry.name.lastIndexOf('.')).toLowerCase()
    if (!audioExtensions.has(ext)) continue

    const publicPath = `/${relative(join(rootDir, 'public'), fullPath).split(sep).join('/')}`
    const folderName = relative(musicDir, dir).split(sep).filter(Boolean).pop() || ''
    const fileName = entry.name.replace(/\.[^.]+$/, '')

    results.push({
      url: publicPath,
      title: fileName,
      artist: folderName ? slugToLabel(folderName) : 'Unknown Artist'
    })
  }

  return results
}

const main = async () => {
  const playlist = (await walk(musicDir)).sort((a, b) => a.url.localeCompare(b.url))

  await writeFile(outputFile, `${JSON.stringify(playlist, null, 2)}\n`, 'utf8')
  console.log(`Wrote ${playlist.length} tracks to ${relative(rootDir, outputFile)}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
