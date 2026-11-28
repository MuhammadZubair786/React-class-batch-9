import { createContext, useState } from "react";
export const ThemeContext = createContext()
export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("light")
    const toogleTheme = (prev) => {
        prev == "light" ? setTheme("dark") : setTheme("light")
        // if (prev == "light") {
        //     setTheme("dark")
        // }
        // else {
        //     setTheme("light")
        // }
    }
    return (
        <ThemeContext.Provider
            value={{
                theme,
                toogleTheme
            }}>
            {children}
        </ThemeContext.Provider>
    )
}