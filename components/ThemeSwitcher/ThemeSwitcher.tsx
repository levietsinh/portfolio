"use client"
import React from "react";
import "./ThemeSwitcher.scss";
const ThemeSwicher = () => {
    const [theme, setTheme] = React.useState('dark');
  React.useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if(savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, [])
  const handleToggleTheeme = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    const newTheme = isChecked ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle(
      'dark', newTheme === 'dark'
    )
    localStorage.setItem('theme', newTheme);
  }
  return <label className="switch">
  <input type="checkbox" onChange={handleToggleTheeme} checked={theme === 'dark'} />
  <span className="slider">
    <span className="circle">
      <span className="shine shine-1"></span>
      <span className="shine shine-2"></span>
      <span className="shine shine-3"></span>
      <span className="shine shine-4"></span>
      <span className="shine shine-5"></span>
      <span className="shine shine-6"></span>
      <span className="shine shine-7"></span>
      <span className="shine shine-8"></span>
      <span className="moon"></span>
    </span>
  </span>
</label>
}
export default ThemeSwicher;