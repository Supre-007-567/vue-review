import { ref } from "vue";
export default function () {
    //数据
    const sum = ref(0);

    //方法
    const add = () => {
        sum.value += 1;
    };
    return {
        sum, add
    }
}
