
import reactLogo from './assets/react.svg'
import Count from './Count'
import ShowHide from './Show-Hide'
import './App.css'

function App() {
  
  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>


      <h1>Learn React</h1>
      <ShowHide></ShowHide>
      <Count></Count>
      
    </>
  )
}

export default App
