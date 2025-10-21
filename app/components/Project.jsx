const Project = ({ link, img, name }) => {
  return (
    <a
      href={link}
      target="_blank"
      className="project group flex flex-col h-48 aspect-square border-2 border-black rounded-lg shadow-lg shadow-black/50 cursor-pointer overflow-hidden"
    >
      <div className="projectTop flex-5 flex items-center justify-center bg-gray-800">
        <div className="projectFrame flex items-center justify-center">
          {img ? (
            <img
              src={img}
              alt=""
              className="projectImg w-20 rounded-xl p-2 transition-transform duration-300 ease-in-out group-hover:scale-110"
            />
          ) : (
            <p className="comingSoon text-white font-bold transition duration-300 ease-in-out">
              Coming Soon
            </p>
          )}
        </div>
      </div>

      <div className="projectTitle flex-1 flex items-center justify-center font-bold border-t-2 border-black">
        {name}
      </div>
    </a>
  );
};

export default Project;
