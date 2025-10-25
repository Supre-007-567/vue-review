import { defineStore } from "pinia";

export const useCountStore = defineStore("count", {
  // state 存储数据的地方
  state() {
    return {
      sum: 6,
    };
  },
  //actions放置的是方法 -- 用于响应组件中的 “动作”
  actions: {
    increment(n: number) {
      this.sum += n;
    },
  },
});
