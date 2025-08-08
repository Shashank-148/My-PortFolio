import { assets, workData } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";
import Link from "next/link";

const Work = ({ isDarkMode }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="work"
      className="w-full px-[12%] py-10 scroll-mt-20"
    >
      <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="text-center mb-2 text-lg font-ovo"
      >
        My portfolio
      </motion.h4>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center text-5xl font-ovo"
      >
        My latest work
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="text-center max-w-2xl mx-auto mt-5 mb-12 font-ovo"
      >
        Every project is a blend of purpose and passion — built to solve,
        inspire, and stand out. Take a look at what I’ve been building..
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.6 }}
        className={`grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  my-10 gap-5 ${
          isDarkMode ? "text-black" : ""
        }`}
      >
        {workData.map((project, index) => (
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            key={index}
            className="rounded-lg overflow-hidden shadow-md bg-white flex flex-col"
          >
            {/* Top half - Image */}
            <div
              className="h-1/2 w-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${project.bgImage})`,
                minHeight: "200px",
              }}
            ></div>

            {/* Bottom half - Content */}
            <div className="flex justify-between items-center px-4 py-4">
              <div>
                <h2 className="font-semibold text-base">{project.title}</h2>
                <p className="text-sm text-gray-600">{project.description}</p>
              </div>

              {project.link && project.link.startsWith("http") ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border rounded-full border-black w-9 h-9 flex items-center justify-center shadow-[2px_2px_0_#000] hover:bg-lime-300 transition cursor-pointer"
                >
                  <Image
                    src={assets.send_icon}
                    alt="send icon"
                    className="w-4"
                  />
                </a>
              ) : (
                <Link
                  href={project.link || "/confidential"}
                  className="border rounded-full border-black w-9 h-9 flex items-center justify-center shadow-[2px_2px_0_#000] hover:bg-lime-300 transition cursor-pointer"
                >
                  <Image
                    src={assets.send_icon}
                    alt="send icon"
                    className="w-4"
                  />
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.a
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.1 }}
        className={`w-max flex items-center justify-center gap-2  border-[0.5px]  rounded-full py-3 px-10 mx-auto my-20 duration-500 ${
          isDarkMode
            ? "text-white border-white hover:bg-darkHover"
            : "border-gray-700 text-gray-700 hover:bg-lightHover"
        }`}
        href=""
      >
        Show more{" "}
        <Image
          src={
            isDarkMode ? assets.right_arrow_bold_dark : assets.right_arrow_bold
          }
          alt="Right arrow"
          className="w-4"
        />
      </motion.a>
    </motion.div>
  );
};

export default Work;
