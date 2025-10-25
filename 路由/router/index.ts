// 创建一个路由器，并暴露出去

// 第一步：引入createRouter
import { createRouter, createWebHistory } from 'vue-router'

// 第二步：创建路由器
const router = createRouter({
  history: createWebHistory(), //路由器的工作模式（稍后讲解）
  routes: [ //一个一个的路由规则
    {
      name: 'zhuye',
      path: '/home',
      component: () => import("@/components/Home.vue")
    },
    {
      name: 'xinwen',
      path: '/news',
      component: () => import("@/components/News.vue"),
      children: [
        {
          name: 'detail',
          path: 'detail/:id/:title/:content?',
          component: () => import("@/components/Detail.vue"),
          props: true
        }
      ]
    },
    {
      name: 'guanyu',
      path: '/about',
      component: () => import("@/components/About.vue")
    },
    {
      path: '/',
      redirect: '/home'
    }
  ]
})

// 暴露出去router
export default router
