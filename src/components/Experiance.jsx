import React from "react";
import html from "../../public/html.png";
import css from "../../public/css.jpg";
import java from "../../public/java.png";
import javascript from "../../public/javascript.png";

import spring from "../../public/spring.png";
import springBoot from "../../public/springBoot.jpg";
import hibernate from "../../public/jsp.png";
import jdbc from "../../public/jdbc.jpg"
import jpa from "../../public/jpa.jpg"
import jsp from "../../public/jsp.png"
function Experiance() {
  const cardItem = [
     {
      id: 6,
      logo: html,
      name: "HTML",
    },
    {
      id: 1,
      logo: css,
      name: "CSS",
    },

      {
      id: 2,
      logo: javascript,
      name: "JavaScript",
    },

    {
      id: 3,
      logo: java,
      name: "Java",
    },

    
     {
      id: 6,
      logo: hibernate,
      name: "Hibernate",
    },

      {
      id: 7,
      logo: jdbc,
      name: "JDBC",
    },
      {
      id: 7,
      logo: jpa,
      name: "JPA",
    },
      {
      id: 8,
      logo: jsp,
      name: "JSP",
    },
    {
      id: 4,
      logo: spring,
      name: "Spring",
    },
    {
      id: 5,
      logo: springBoot,
      name: "Spring Boot",
    },
     
  ];
  return (
    <div
      name="Experiance"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
    >
      <div>
        <h1 className="text-3xl font-bold mb-5">Experiance</h1>
        <p className="  ">
          I' am doing Training as a Java Full Stack Developer . Here are the at the J/Q-Spider,Noida.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-7 my-3">
          {cardItem.map(({ id, logo, name }) => (
            <div
              className=" flex flex-col items-center justify-center border-[2px] rounded-full md:w-[200px] md:h-[200px] shadow-md p-1 cursor-pointer hover:scale-110 duration-300"
              key={id}
            >
              <img src={logo} className="w-[150px] rounded-full" alt="" />
              <div>
                <div className="">{name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experiance;
