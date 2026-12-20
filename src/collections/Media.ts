import path from 'path'
import { fileURLToPath } from 'url'
import type { CollectionConfig } from 'payload'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: ({ req }) => {
      if (req.user) return true
      if (!req.url) return false
      try {
        return new URL(req.url, 'http://localhost').pathname.startsWith(
          '/api/media/file/',
        )
      } catch {
        return false
      }
    },
  },
  upload: {
    staticDir: path.resolve(dirname, '../../media'),
    mimeTypes: ['image/*'],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
    },
  ],
}
