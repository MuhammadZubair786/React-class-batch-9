import { useContext } from "react"
import { MyContext } from "./Config/Store"
import { ThemeContext } from "./Config/Theme"
import About from "./ChangeTheme"
import "./App.css"

const App = () => {
  const { email } = useContext(MyContext)
  const { theme } = useContext(ThemeContext)
  return (
    <>
      <h1 
      className={theme=="light"? "light":"dark"}
      style={{
        height: "60px",
       
      }}>Main page  {email}</h1>
      <About />

    </>
  )
}





export default App