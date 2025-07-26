import { Button } from 'antd'


function XuButton() {
    const cssStyle = { padding: "10px 20px", borderRadius: "10px" }
    return <button style={cssStyle }></button>
}

function Home() {
    return <div>
        我是home组件
        <Button type='primary' icon>Primay Button</Button>
        </div>
}

export default Home 