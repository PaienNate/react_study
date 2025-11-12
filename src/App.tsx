import './App.css'
import Layout from './app/layout'

function App() {
  return (
    <>
    {/* 在 React 中，children属性有两种传递方式 */}
    {/* <Layout children={Empty()}></Layout> 不推荐 */}
    <Layout>
      {/* 这是推荐方式 */}
      <div></div>
    </Layout>
    </>
  )
}

export default App
