"use client";

const Skill = ({ img, name }) => {
  return (
    <div
      className="skill group h-[150px] aspect-square border-[3px] border-neutral-900 rounded-lg flex flex-col justify-center items-center bg-white transition-all duration-300"
    >
      <img
        src={img}
        alt={name}
        className="skillImage mt-2 h-1/2 flex justify-center transition-transform duration-300 group-hover:scale-110 object-cover"
      />
      <span className="skillName text-black font-bold text-center mt-2 flex justify-center items-center">
        {name}
      </span>
    </div>
  );
};

export default Skill;
