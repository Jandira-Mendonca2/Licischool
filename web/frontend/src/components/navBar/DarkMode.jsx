import React from 'react'
import LightButton from "C:/Users/USER/Desktop/Proj1/web/frontend/src/assets/website/lightmode.png"
import DarkButton from "C:/Users/USER/Desktop/Proj1/web/frontend/src/assets/website/darkmode.png"
const DarkMode = () => {
    const [theme, setTheme]= React.useState(localStorage.getItem("theme") ? localStorage.getItem("theme") : "light");

    const element = document.documentElement;
    console.log(element);

    // set theme to localStorage and HTML
    React.useEffect(() => {
      localStorage.setItem("theme", theme);
      if(theme === "dark"){
        element.classList.add("light");
        element.classList.add("dark");
      } else{
        element.classList.remove("light");
        element.classList.remove("dark");
      }
    })
  return (
    <div className='relative'>
        <img
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")} src={LightButton} 
        alt='Light mode' className={`w-8 cursor-pointer absolute right-0 z-10 ${theme=== "dark" ? "opacity-0" : "opacity-100"} transition-all duration-300`}/>

        <img onClick={() => setTheme(theme === "dark" ? "light" : "dark")} 
        src={DarkButton} alt='Dark mode' className={`w-8 cursor-pointer`}/>
    </div>
  );
}

export default DarkMode