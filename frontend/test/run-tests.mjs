// 用 esbuild 把带 @/ 别名的 TS 测试代码打成单文件，再交给 node:test 运行。
import { build } from 'esbuild'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.dirname(fileURLToPath(import.meta.url))
const entry = path.join(root, 'reinspection.test.ts')
const outfile = path.join(root, '.tmp-reinspection-test.mjs')

await build({
  entryPoints: [entry],
  outfile,
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  alias: { '@': path.join(root, '..', 'src') },
  logLevel: 'warning',
})

await import(outfile)
