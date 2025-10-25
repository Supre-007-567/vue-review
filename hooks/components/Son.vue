<script lang="ts" setup>
import useDog from "@/hooks/useDog.ts";
import useSum from "@/hooks/useSum";
// import { ref } from "vue";
// import axios from "axios";
// import { nanoid } from "nanoid";

//求和
const { sum, add } = useSum();
//获取小狗
const { dogList, addDog } = useDog();
</script>

<template>
  <div>当前求和为：{{ sum }}</div>
  <button @click="add">+1</button>
  <hr />
  <button @click="addDog">再来一只</button><br />
  <img v-for="item in dogList" :src="item.url" :key="item.id" alt="" />
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
}
img {
  /* width: 100px; */
  height: 200px;
  /* object-fit: cover; */
  vertical-align: bottom;
}
</style>
