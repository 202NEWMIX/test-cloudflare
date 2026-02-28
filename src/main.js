import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import { installDirective } from './utils/directives/index';
// import './lib/flexible.js';

const app = createApp(App);
installDirective(app); // 注册全局指令
app.use(ElementPlus);

app.mount('#app');
