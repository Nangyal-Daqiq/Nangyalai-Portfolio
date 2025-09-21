import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  const project1Ref = useRef(null);
  const project2Ref = useRef(null);
  // const project3Ref = useRef(null);

  useGSAP(() => {
    const projects = [
      project1Ref.current,
      project2Ref.current,
      // project3Ref.current,
    ];

    projects.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );
  }, []);

  return (
    <section id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          {/* {LEFT} */}
          <div className="first-project-wrapper" ref={project1Ref}>
            <div className="image-wrapper hover:scale-103 transition-transform duration-500">
              <img src="/images/Game-hub.png" alt="Game-hub" />
            </div>
            <div className="text-content">
              <h2>
                <a
                  href="https://game-hub-theta-mocha-48.vercel.app/"
                  target="_blank"
                  className="hover:text-gray-400 transition-colors duration-400"
                >
                  A Powerful and User-Friendly Video Game Discovery Application
                </a>
              </h2>
              <p className="text-white-50 md:text-xl">
                An app built with React, TypeScript, & Chakra UI for a fast,
                user-friendly experience.
              </p>
            </div>
          </div>

          {/* {RIGHT} */}
          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={project2Ref}>
              <div className="image-wrapper hover:scale-103 transition-transform duration-500">
                <img
                  src="/images/Nancloud.png"
                  alt="Library Management Platform"
                />
              </div>
              <div className="text-content">
                <h2>
                  <a
                    href="https://nancloud.vercel.app/"
                    target="_blank"
                    className="hover:text-gray-400 transition-colors duration-400"
                  >
                    Nancloud - A Cloud Hosting Platform
                  </a>
                </h2>
                <p className="text-white-50 md:text-xl">
                  A Responsive and Fast Cloud Hosting Website built using the
                  Mobile-First approach to ensure Usability and Satisfaction.
                </p>
              </div>
            </div>

            {/* <div className="project" ref={project3Ref}>
              <div className="image-wrapper bg-[#ffe7eb]">
                <img src="/images/project3.png" alt="YC Directory" />
              </div>
              <h2>YC Directory - A Startup Showcase App</h2>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
