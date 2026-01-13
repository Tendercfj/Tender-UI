import { dts } from 'rollup-plugin-dts'
export default {
  input: './packages/index.ts',   // 与 vite 入口保持一致
  output: {
    file: './dist/index.d.ts',    // 最终单文件声明
    format: 'es'
  },
  plugins: [dts()],
  external: [/\.css$/]             // 忽略 CSS 引用
}
