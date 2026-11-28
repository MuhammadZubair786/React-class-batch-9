import { useContext } from "react"
import { MyContext } from "./Config/Store"
import { ThemeContext } from "./Config/Theme"

const About = () => {
  const { count, email } = useContext(MyContext)
  const { toogleTheme, theme } = useContext(ThemeContext)
  return (
    <>
      <h1>{email}{count}</h1>
      <button onClick={() => toogleTheme(theme)}>Update theme :{theme}</button>
      <Profile />
    </>
  )
}


const Profile = () => {
  const { setIncrement } = useContext(MyContext)
  return (
    <>
      <button onClick={() => setIncrement()}>Update count value</button>
    </>

  )
}
export default About