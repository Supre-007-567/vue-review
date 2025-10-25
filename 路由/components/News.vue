<script setup lang="ts" name="News">
import { nanoid } from "nanoid";
import { RouterLink, RouterView } from "vue-router";
import { ref } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();
const newsList = ref([
  { id: nanoid(), title: "抗癌食物", content: "西兰花" },
  { id: nanoid(), title: "何为彭于晏", content: "无解" },
  { id: nanoid(), title: "胡歌的假期", content: "666演都不演了" },
  { id: nanoid(), title: "好消息好消息!", content: "快过年了" },
]);

interface NewsInter {
  id: string;
  title: string;
  content: string;
}

const handleClick = (news: NewsInter) => {
  router.push({
    name: "detail",
    params: {
      id: news.id,
      title: news.title,
      content: news.content,
    },
  });
};
</script>
<template>
  <div class="news">
    <!-- 导航区 -->
    <ul>
      <li v-for="item in newsList" :key="item.id">
        <!-- 第二种 -->
        <button @click="handleClick(item)">详情</button>
        <RouterLink
          :to="{
            name: 'detail',
            params: {
              id: item.id,
              title: item.title,
              content: item.content,
            },
          }"
          >{{ item.title }}</RouterLink
        >
      </li>
    </ul>
    <!-- 展示区 -->
    <div class="news-content">
      <RouterView></RouterView>
    </div>
  </div>
</template>

<style scoped>
/* 新闻 */
.news {
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  height: 100%;
}
.news ul {
  margin-top: 30px;
  /* list-style: none; */
  padding-left: 10px;
}
.news li::marker {
  color: #64967e;
}
.news li > a {
  font-size: 18px;
  line-height: 40px;
  text-decoration: none;
  color: #64967e;
  text-shadow: 0 0 1px rgb(0, 84, 0);
}
.news-content {
  width: 70%;
  height: 90%;
  border: 1px solid;
  margin-top: 20px;
  border-radius: 10px;
}
</style>
