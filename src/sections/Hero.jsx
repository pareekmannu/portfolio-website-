import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import { words } from "../constants";
import HeroExperience from "../components/models/hero_models/HeroExperience";

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10">
        <img src="/images/bg.png" alt="" />
      </div>

      <div className="hero-layout">
        {/* LEFT: Hero Content */}
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>Kanishk Pareek</h1>
              <h1>Data Analyst | Python, SQL, Power BI</h1>
              <h1>Converting raw transactional data into business insights</h1>
            </div>
 
            <p className="text-white-50 md:text-xl relative z-10 pointer-events-none">
              I build end-to-end data pipelines, interactive dashboards, and
              analytical models that help teams spot revenue leakage and make
              confident decisions.
            </p>
            <div className="mt-6 text-white-50 space-y-2 relative z-10">
              <p>📍 New Delhi</p>
              <p>📧 pareekmannu78@gmail.com</p>
              <p>📞 +91 7701848415</p>
              <p>
                🔗
                <a
                  href="https://www.linkedin.com/in/kanishkpareek7701"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#8eb7ff] hover:underline"
                >
                  linkedin.com/in/kanishkpareek7701
                </a>
              </p>
            </div>
 
            <Button
              text="See Experience"
              className="md:w-80 md:h-16 w-60 h-12"
              id="experience"
            />
          </div>
        </header>

        {/* RIGHT: 3D Model or Visual */}
        <figure>
          <div className="hero-3d-layout">
            <HeroExperience />
          </div>
        </figure>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
