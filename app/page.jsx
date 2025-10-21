"use client";
import { useEffect } from "react";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import Typewriter from "typewriter-effect";



const Home = () => {
  useEffect(() => {
    let banner = document.querySelector(".banner");
    let canvas = document.querySelector(".dotsCanvas");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let ctx = canvas.getContext("2d");

    let dots = [];
    let colors = [
      "#DF1F2D",
      "#B11313",
      "#2B3784",
      "#447BBE",
      "#eee",
      "#545454",
      "#596d91",
    ];

    for (let index = 0; index < 50; index++) {
      dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const drawDots = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((dot) => {
        ctx.fillStyle = dot.color;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    drawDots();

    const handleMouseMove = (event) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawDots();

      let rect = canvas.getBoundingClientRect();
      let mouse = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };

      dots.forEach((dot) => {
        let distance = Math.sqrt(
          Math.pow(mouse.x - dot.x, 2) + Math.pow(mouse.y - dot.y, 2)
        );
        if (distance < 300) {
          ctx.strokeStyle = dot.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(dot.x, dot.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      });
    };

    const handleMouseOut = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawDots();
    };

    banner.addEventListener("mousemove", handleMouseMove);
    banner.addEventListener("mouseout", handleMouseOut);

    return () => {
      banner.removeEventListener("mousemove", handleMouseMove);
      banner.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  const resume = "/CV.pdf";
  

  return (
    <>

      <div className="banner relative flex justify-center items-center w-full h-[calc(100vh-100px)]">

        <canvas className="dotsCanvas absolute top-0 left-0 w-full h-full pointer-events-none -z-50 bg-transparent"></canvas>


        <div className="home flex flex-col md:flex-row justify-center items-center w-full mt-[5%]">

          <div className="Left flex flex-col  justify-center items-center flex-1 text-center md:text-left px-4">
            <div className="homeTexts">
              <h1 className="font-bold text-3xl md:text-4xl">Hi there, I'm Alper Ertugrul</h1>
              <h2 className="text-xl md:text-2xl font-semibold mt-2">
                I'm into{" "}
                <span className="text-primary">
                  <Typewriter
                    options={{
                      strings: [
                        "Front End Development",
                        "Game Development",
                      ],
                      autoStart: true,
                      loop: true,
                    }}
                  />
                </span>
              </h2>


              <a href={resume} download="Resume" className="downloadBtn border-4 border-black bg-white flex justify-center items-center rounded-xl w-[max-content] py-3 px-4 font-bold mt-5 cursor-pointer transition-all duration-300 hover:bg-neutral-900 hover:text-white gap-2">
                <DownloadRoundedIcon />
                Download My CV
              </a>

            </div>
          </div>

          <div className="Right flex justify-center items-center flex-1 mb-[40%] md:mb-0 ">
            <div className="imgFrame flex justify-center items-center overflow-hidden rounded-full">
              <img src="./ben2.png" alt="" className="me h-[300px] max-md:h-[200px]" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
