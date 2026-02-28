import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import postCssPxToRem from 'postcss-pxtorem';
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    host: '0.0.0.0',
    // proxy: {
    //   '/api': {
    //     target: 'https://yjy.jianceyujin.com:8088',
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/api/, '')
    //   }
    // }
  },
  css: {
    postcss: {
      plugins: [
        // postCssPxToRem({
        //   rootValue: 14,
        //   unitPrecision: 5,
        //   propList: ['*'],
        //   selectorBlackList: [],
        //   replace: true, // 生产环境直接替换，减少运行时计算
        //   mediaQuery: false,
        //   minPixelValue: 2, // 小于2px不转换，减少冗余
        // }),
      ],
    },
  },
});
