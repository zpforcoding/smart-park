import Mock from "mockjs"

Mock.mock("http://www.demo.com/login", "post", (options: any) => {
    return {
        code: 500,
        message: "登录成功",
        data: {
            username: "赵铁柱",
            token: "mocktoken123456admin"
        }
    }
})