import Project from "../components/Project";
import WorkOutlineRoundedIcon from '@mui/icons-material/WorkOutlineRounded';

const Projects = () => {

  return (
    <div className="projects flex flex-col justify-center items-center h-[calc(100vh-100px)] gap-5">
      <title>Projects</title>

      <div className="projectsTitle text-5xl font-bold flex justify-center items-center gap-3"><WorkOutlineRoundedIcon className='projectsIcon' style={{ fontSize: "xxx-large" }} /> My Projects </div>

      <div className="projectscontainer flex flex-wrap justify-center items-center gap-5 w-[70%] h-[70%] overflow-y-scroll">
        <Project link="https://vixygames.vercel.app/" img="/arkaplansızlogo.png" name="Vixy Games" />
        <Project link="https://barbershopsimulator.vercel.app/" img="/barbershopicon.png" name="Barber Shop Simulator" />
        <Project link="https://dogjump.vercel.app/" img="/dogjumplogo.png" name="Dog Jump" />
        <Project link="https://marketplace.visualstudio.com/items?itemName=VixyGames.easywebcreator-v2&ssr=false#review-details/" img="/ben2.png" name="Easy Web Creator" />
        <Project link="https://alpersfood.vercel.app/" img="/foodlogo.png" name="Alper's Food" />
        <Project link="https://imagetotextai.netlify.app/" img="/imgtotextlogo.png" name="Img To Text Converter" />
        <Project link="https://personaladminpanel.netlify.app/" img="/adminpanellogo.png" name="Admin Panel" />
        <Project link="https://bespiderman.netlify.app/" img="/spiderlogo.png" name="Be Spiderman" />
        <Project link="https://airportpatrol.netlify.app/" img="/airportpatrollogo.png" name="Airport Patrol" />
        <Project />
      </div>
    </div>
  );
};

export default Projects;
