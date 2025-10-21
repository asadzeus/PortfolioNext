"use client";
import { SendRounded, X } from "@mui/icons-material";
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const Contact = () => {

  const submitContact = async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const resp = await SendEmail(name, email, subject);

    if (resp.success) {
      toast.success("Message sended.");
    }
    else {
      toast.error("Message sending failed!");
    }

  }
  return (
    
    <div className="contact flex justify-center items-center h-[calc(100vh-100px)]">
      <title>Contact</title>
      
      <div className="contactContainer flex flex-col justify-center items-center gap-6 w-[500px]">

        <h1 className="my-4 text-2xl font-bold">Contact Me</h1>

        <form onSubmit={submitContact} className="flex flex-col justify-center items-center gap-5 w-full mb-4" >

          <div className="formTop flex justify-center items-center gap-4 w-full">

            <input type="text" placeholder="Name:" className="border-2 rounded-md p-2 w-full" required/>
            <input type="text" placeholder="Email:" className="border-2 rounded-md p-2 w-full" required/>

          </div>
         
          <textarea type="text" rows={5} placeholder="Message:" className="border-2 rounded-md p-2 resize-none w-full" required/>

          <button type="submit" className="sendMessage outline-none px-4 py-2 rounded-xl duration-300 ease-in-out bg-[#32a895] hover:bg-mint hover:scale-105 text-white border-black hover:cursor-pointer flex justify-center items-center gap-3">Send <SendRounded/></button>
        </form>

        <hr className="border-1 w-full"/>

         <div className="links flex justify-center items-center gap-4">
          <a href="https://x.com/VixyGamesX" target="_blank" className="contactIcon p-3 border-3 rounded-[50%] hover:cursor-pointer hover:bg-black hover:text-white hover:border-3 hover:border-black transition">
            <X style={{fontSize:"30px"}}/>
          </a>
          <a href="https://www.instagram.com/vixy.games/" target="_blank" className="contactIcon p-3 border-3 rounded-[50%] hover:cursor-pointer hover:bg-red-500 hover:text-white hover:border-3 hover:border-black transition">
            <InstagramIcon style={{fontSize:"30px"}}/>
          </a>
          <a href="https://www.linkedin.com/in/alper-ertugrul-97b03b1b8/" target="_blank" className="contactIcon p-3 border-3 rounded-[50%] hover:cursor-pointer hover:bg-blue-500 hover:text-white hover:border-3 hover:border-black transition">
            <LinkedInIcon style={{fontSize:"30px"}}/>
          </a>
          <a href="https://github.com/asadzeus?tab=repositories" target="_blank" className="contactIcon p-3 border-3 rounded-[50%] hover:cursor-pointer hover:bg-black hover:text-white hover:border-3 hover:border-black transition">
            <GitHubIcon style={{fontSize:"30px"}}/>
          </a>
        </div>


      </div>
     

    </div>
  );
};

export default Contact;

