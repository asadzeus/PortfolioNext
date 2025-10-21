"use client"
import { useEffect } from 'react';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { usePathname } from 'next/navigation'

const Navbar = () => {

  const route = usePathname();

  useEffect(() => {
    function handleResize() {
      const as = document.getElementById("navbarBottom");
      if (window.innerWidth > 650) {
        as.style.display = "none";
        as.style.visibility = "hidden";
      }
    }

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className='navbar flex justify-center items-center h-[100px] border-b-1 border-black'>
      <div className='left flex justify-center items-center flex-1'>
        <a href='/' className='text-3xl font-bold'>My Portfolio</a>
      </div>
      <div className='right flex justify-center items-center flex-1 gap-3'>
        <a href="/" className={`text-xl p-3 hover:text-primary-light hover:border-b-2 font-bold ${route === "/" ? "border-b-2" : ""}`}>Home</a>
        <a href="/About" className={`text-xl p-3 hover:text-primary-light hover:border-b-2 font-bold ${route === "/About" ? "border-b-2" : ""}`}>About</a>
        <a href="/Projects" className={`text-xl p-3 hover:text-primary-light hover:border-b-2 font-bold ${route === "/Projects" ? "border-b-2" : ""}`}>Projects</a>
        <a href="/Skills" className={`text-xl p-3 hover:text-primary-light hover:border-b-2 font-bold ${route === "/Skills" ? "border-b-2" : ""}`}>Skills</a>
        <a href="/Contact" className={`text-xl p-3 hover:text-primary-light hover:border-b-2 font-bold ${route === "/Contact" ? "border-b-2" : ""}`}>Contact</a>
      </div>

      <div className="navbatBottom"></div>
    </div>

  )
}

export default Navbar
