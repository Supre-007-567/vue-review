<template>
  <div class="home">
    <img src="http://www.atguigu.com/images/index_new/logo.png" alt="" />
  </div>
</template>

<script setup lang="ts" name="Home">
import { onMounted } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();
//三秒后跳转到新闻页
// onMounted(() => {
//   setInterval(() => {
//     router.push("/news");
//   }, 3000);
// });
</script>

<style scoped>
.home {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}
</style>
