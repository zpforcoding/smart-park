import logo from "../../assets/logo.png"
import bg from "../../assets/bg.jpg"
import lgbg from "../../assets/lgbg.jpg"
import "./index.scss"
import { Button, Checkbox, Form, Input } from "antd"
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import http from "../../utils/http"
import { useEffect } from "react"

function Login() {
    const [form] = Form.useForm()
    const handleLogin = () => {
        form.validateFields().then((res) => {
            console.log(res)
        }).catch((err) => {
            console.log(err)
        })
    }
    useEffect(() => {
        http({
            method: "post",
            url: "/login",
            data: {
                username: "赵铁柱",
                password: 123456
            }
        }).then((res) => {
            console.log("请求结果是: ", res)
        })
    }, [])

    return <div className="login" style={{backgroundImage: `url(${bg})`}}>
            <div className="lgbg" style={{backgroundImage: `url(${lgbg})`}}>
                <div className="part">
                    <div className="title">
                        <div className="logo">
                            <img src={logo} width={100}/>
                        </div>
                        <h1>红发智慧园区管理平台</h1>
                        <Form
                            name="basic"
                            style={{ maxWidth: 600 }}
                            initialValues={{ remember: true }}
                            autoComplete="off"
                            form={form}
                        >
                            <Form.Item
                            name="username"
                            rules={[{ required: true, message: '用户名不能为空!' }]}
                            >
                            <Input prefix={<UserOutlined/>}/>
                            </Form.Item>

                            <Form.Item
                            name="password"
                            rules={[{ required: true, message: '密码不能为空!' }]}
                            >
                            <Input.Password prefix={<LockOutlined />}/>
                            </Form.Item>

                            <Form.Item >
                                <Button 
                                type="primary" 
                                style={{width: "100%"}}
                                onClick={handleLogin}
                                >
                                    登录
                                </Button>
                            </Form.Item>
                        </Form>
                    </div>
                </div>
            </div>
    </div> 
}

export default Login