import nextConfig from 'eslint-config-next'

const config = [
  {
    ignores: ['.yarn/**', 'src/payload-types.ts'],
  },
  ...nextConfig,
  {
    rules: {
      'react-hooks/exhaustive-deps': 'error',
    },
  },
]

export default config
