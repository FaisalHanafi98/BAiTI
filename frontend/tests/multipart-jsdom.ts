import { builtinEnvironments } from 'vitest/environments'
import type { Environment } from 'vitest/environments'

export default {
  name: 'multipart-jsdom',
  transformMode: 'web',
  async setup(global, options) {
    // MSW forwards intercepted XHR bodies to Node's Request. Keep its matching
    // multipart constructors while jsdom supplies the document and controls.
    const { Blob, File, FormData } = global
    const environment = await builtinEnvironments.jsdom.setup(global, options)
    Object.assign(global, { Blob, File, FormData })
    return environment
  },
} satisfies Environment
