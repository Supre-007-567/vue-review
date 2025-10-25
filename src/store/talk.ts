import { defineStore } from "pinia";
import axios from "axios";
import { nanoid } from "nanoid";
import { ref } from "vue";
export const useTalkStore = defineStore(
  "talk",
  () => {
    const talkList = ref([
      { id: "ftrfasdf01", title: "余生不想请你指教了，领教够了" },
      { id: "ftrfasdf02", title: "你老是这么抠门，门都被你，抠坏了好几扇。" },
      { id: "ftrfasdf03", title: "仗义每从屠狗辈，负心多是读书人。" },
    ]);

    async function getTalk() {
      // 发请求，下面这行的写法是：连续解构赋值+重命名
      const {
        data: { data: title },
      } = await axios.get("https://api.mymzf.com/api/dujitang");
      // 把请求回来的字符串，包装成一个对象
      const obj = { id: nanoid(), title };
      // console.log(res.data.data);
      // 放到数组中
      talkList.value.unshift(obj);
    }

    return {
      talkList,
      getTalk,
    };
  },
  {
    persist: true,
  },
);
