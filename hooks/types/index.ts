
//定义一个接口 用于限制 userInfo 对象的具体属性
export interface UserInter{
    id: string,
    name: string,
    age: number,
}

// 一个自定义类型
export type UserList = Array<UserInter>