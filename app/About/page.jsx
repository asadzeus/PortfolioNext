
const About = () => {

  return (
    <div className="about flex justify-center items-center h-[calc(100vh-100px)]">
      <title>About</title> 
      <div className='left flex justify-center items-center flex-1'>
        <img src="/about.png" alt="about image" />
      </div>
      <div className='right flex  justify-center items-center flex-1'>
        <div className="container flex flex-col justify-center items-start gap-5 w-[75%]">
        <h1 className="text-4xl font-bold p-2 border-b-2 ">About Me</h1>
        <p className="font-bold text-xl">I am a Front-End, Game developer based in Turkey. I am an Computer Engineering graduate from EUL. I am very passionate about improving my coding skills & developing games & websites. I build Games using (Unreal Engine, Blender) and Websites using (Next JS, HTML, CSS). Working for myself to improve my skills.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
