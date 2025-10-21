"use client";
import Skill from "../components/Skill";
import ComputerRoundedIcon from "@mui/icons-material/ComputerRounded";

const skillItems = [
  { name: "React", img: "/reactlogo.png" },
  { name: "Next Js", img: "/nextjsicon.png" },
  { name: "Javascript", img: "/jslogo.png" },
  { name: "Mysql", img: "/mysqllogo.png" },
  { name: "HTML", img: "/htmllogo.png" },
  { name: "CSS3", img: "/csslogo.png" },
  { name: "Unreal Engine", img: "/uelogo.png" },
  { name: "Blender", img: "/blenderlogo.png" },
  { name: "Photoshop", img: "/pslogo.png" },
  { name: "Illustrator", img: "/illustratorlogo.png" },
];

const Skills = () => {
  const duplicated = [...skillItems, ...skillItems]; // iki kez kopya

  return (
    <div id="skills" className="skills flex justify-center items-center w-full h-[calc(100vh-100px)]">
      <div className="skillsContainer bg-[#3268AB] w-[90%] h-[80%] rounded-4xl flex flex-col items-center gap-5 shadow-[0px_7px_20px_-5px_rgba(71,71,71,0.88)] px-8 py-4">
        <div className="skillTitle flex justify-center items-center text-3xl md:text-4xl font-bold text-white gap-4 mt-5">
          <ComputerRoundedIcon style={{ fontSize: "50px" }} />
          Skills & Abilities
        </div>

        {/* Üst scroll - normal yönde */}
        <div className="scrollcontainer w-full overflow-hidden">
          <div className="scrollbox flex items-center gap-4 animate-scroll">
            {duplicated.map((s, i) => (
              <Skill key={`${s.name}-${i}`} name={s.name} img={s.img} />
            ))}
          </div>
        </div>

        {/* Alt scroll - ters yönde */}
        <div className="scrollcontainer w-full overflow-hidden">
          <div className="scrollbox flex items-center gap-4 animate-scroll-reverse">
            {duplicated.slice().reverse().map((s, i) => (
              <Skill key={`${s.name}-rev-${i}`} name={s.name} img={s.img} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
