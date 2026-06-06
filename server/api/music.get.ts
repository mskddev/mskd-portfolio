import { readdir } from 'fs/promises'
import { join } from 'path'

export default defineEventHandler(async (event) => {
  const musicDir = join(process.cwd(), 'public', 'music')
  const audioExtensions = ['.mp3', '.m4a', '.flac', '.wav', '.ogg']
  
  try {
    const files = await scanDirectory(musicDir, audioExtensions)
    return files.map(file => file.replace(join(process.cwd(), 'public'), ''))
  } catch (err) {
    console.error('Error scanning music directory:', err)
    return []
  }
})

async function scanDirectory(dir: string, extensions: string[]): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = await Promise.all(entries.map(async (entry) => {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      return scanDirectory(fullPath, extensions)
    }
    return extensions.some(ext => entry.name.toLowerCase().endsWith(ext)) ? [fullPath] : []
  }))
  return files.flat()
}
