import { createApp } from 'vue'
import App from './App.vue'
// 第一步：引入pinia
import { createPinia } from 'pinia'
// ✅ 引入持久化插件
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

// var a = 100;
const fun = () => {
  console.log('ok')
}
fun()
const app = createApp(App)
// 第二步：创建pinia
const pinia = createPinia()
//持久化插件
pinia.use(piniaPluginPersistedstate)
// 第三步：安装pinia
app.use(pinia)
app.mount('#app')
