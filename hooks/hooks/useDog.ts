import { ref } from "vue";
import axios from "axios";
import { nanoid } from "nanoid";
//https://dog.ceo/api/breed/pembroke/images/random
//https://dog.ceo/api/breeds/image/random
//https://api.thedogapi.com/v1/images/search?limit=1&order=RANDOM
//数据
export default function () {
    const dogList = ref([
        {
            id: nanoid(),
            url: "https://images.dog.ceo/breeds/pembroke/n02113023_1823.jpg",
        },
    ]);
    //方法
    const addDog = async () => {
        try {
            const res = await axios.get(
                "https://api.thedogapi.com/v1/images/search?limit=1&order=RANDOM"
            );
            dogList.value.unshift({
                id: nanoid(),
                url: res.data[0].url,
            });
            console.log(res);

        } catch (error) {
            alert(error);
        }
    };
    //向外部暴露数据
    return {
        dogList, addDog
    }
}
