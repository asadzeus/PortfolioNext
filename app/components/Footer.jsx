
const Footer = () => {

  return (
    <div className="footer flex justify-center items-center h-[120px] bg-black text-white w-screen">
      <div className='left flex flex-col justify-center items-center flex-1 gap-2'>
        <h3>Alper Ertugrul Portfolio</h3>
        <h4>Copyright © 2025 All rights reserved</h4>
      </div>

      <div className='right flex justify-center items-center flex-1 gap-3 [&>*]:text-sm'>
        <a href="/" className="hover:scale-110 transition">Home</a>
        <a href="/About" className="hover:scale-110 transition">About</a>
        <a href="/Projects" className="hover:scale-110 transition">Projects</a>
        <a href="/Skills" className="hover:scale-110 transition">Skills</a>
        <a href="/Contact" className="hover:scale-110 transition">Contact</a>
      </div>
    </div>
  );
};

export default Footer;
