import React from "react";

function About() {
  return (
    <div
      name="About"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20"
    >
      <div>
        <h1 className="text-3xl font-bold mb-5">About</h1>
        <p>
         Hello, I am Mahtab ,i am a passionate Java Full Stack Developer with strong expertise in designing, developing, and maintaining web applications using modern technologies. I specialize in developing both front-end and back-end solutions, ensuring seamless integration between the user interface and server-side logic.
        </p>
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Education & Training
        </h1>

        <span> [B.Tech(IT)], [Global Group Of Institute, Amritsar, Punjab], [2022-26] 
          </span> <br />

        <span>
          [Intermediate],
          [BSEB, Patna], [2020-22]
        </span><br />
        

          <span>[Java Full Stack ], [JSpider, Noida],[2025-26]</span>
        <br />
        <br />
        <h1 className="text-green-600 font-semibold text-xl">
          Skills & Expertise
        </h1>
        <span>
          Proficient in Java, Strong foundation in core Java concepts, object-oriented programming, multithreading, collections, and exception handling. 
        </span><br />
        <span> Strong grasp of [Design Principles/Concepts]
          Excellent problem-solving skills Effective communicator and
          collaborator </span>

        
        <br />
        <br />
        {/* <h1 className="text-green-600 font-semibold text-xl">
          Achievements & Awards
        </h1>
        <span>
          [Award/Recognition], [Organization/Institution], [Year] [Achievement],
          [Organization/Platform], [Year]
        </span>
        <br />
        <br /> */}
        <h1 className="text-green-600 font-semibold text-xl">
          Mission Statement
        </h1>
        <p>
          My mission is to design and develop full-stack applications that combine robust Java-based backends with dynamic, responsive frontends — turning complex business requirements into simple, high-performing digital solutions.
        </p>
        <br></br>
         <p>
          To grow as a Java Full Stack Developer by mastering modern frameworks like Spring Boot, React, and Hibernate, and to contribute to building efficient, secure, and scalable web solutions.
        </p>
      </div>
    </div>
  );
}

export default About;
