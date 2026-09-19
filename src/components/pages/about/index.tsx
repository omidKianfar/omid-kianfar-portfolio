"use client";

import { motion } from "framer-motion";
import TitleComponent from "../Home/title";

const AboutComponent = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 cursor-default"
    >
      <TitleComponent
        eyebrow="About Me"
        title="Engineering digital experiences with precision and scale"
        description="I bridge the gap between complex business requirements and high-performance user interfaces."
      />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-12 space-y-8 text-slate-300 leading-8"
      >
        <p>
          With 6 years of experience in web development, I specialize in
          building scalable, maintainable, and performance-optimized web
          applications. Having spent nearly 4 years working remotely as a
          front-end developer with international teams and clients across the
          U.S., Canada, and Europe, I have developed a strong focus on front-end
          architecture, cross-functional collaboration, agile methodologies, and
          delivering reliable solutions for complex products.
        </p>

        <p>
          My approach is rooted in the philosophy that great code is not just
          about functionality, but also about long-term maintainability. I am
          deeply passionate about designing robust component systems, ensuring
          seamless integration between front-end logic and backend services, and
          proactively identifying gaps and technical issues that can affect the
          overall product.
        </p>

        <p>
          Whether it is optimizing complex React state management, working with
          GraphQL and API integrations, or ensuring a pixel-perfect
          design-to-code transition, I thrive in challenging environments where
          attention to detail and a commitment to clean, testable code are the
          cornerstones of success.
        </p>

        <p className="border-l-2 border-sky-400 pl-6 italic text-slate-400">
          "I don’t just write code; I engineer solutions that help teams scale
          and products evolve."
        </p>

        <div className="pt-8">
          <a
            href="/pdf/Omid-Kianfar-Resume.pdf"
            download
            className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 font-semibold transition group"
          >
            <span>Download Full Resume</span>

            <motion.span
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
              className="text-lg"
            >
              →
            </motion.span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AboutComponent;
