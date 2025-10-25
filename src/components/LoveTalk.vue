<script setup lang="ts" name="LoveTalk">
import { useTalkStore } from '@/store/talk.ts'
import { storeToRefs } from 'pinia'
const talkStore = useTalkStore()
const { talkList } = storeToRefs(talkStore)
// 数据

// 方法
function getLoveTalk() {
  talkStore.getTalk()
}
// const fun = () => {
//   console.log('ok')
// }
</script>

<template>
  <div class="talk">
    <button @click="getLoveTalk">获取一句鸡汤</button>
    <ul>
      <li v-for="talk in talkList" :key="talk.id">
        {{ talk.title }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.talk {
  background-color: orange;
  padding: 10px;
  border-radius: 10px;
  box-shadow: 0 0 10px;
}
</style>
