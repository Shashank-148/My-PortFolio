import Head from "next/head";
import Link from "next/link";
import { FaLock } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";
import { IoArrowBack } from "react-icons/io5"; // Back icon

export default function Confidential() {
  return (
    <>
      <Head>
        <title>Confidential Project</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#fdfbfb] to-[#ebedee] px-4">
        <div className="max-w-xl w-full bg-white/90 backdrop-blur-lg border border-gray-200 p-10 rounded-2xl shadow-xl text-center">
          {/* Lock Icon */}
          <div className="flex justify-center mb-4">
            <div className="bg-red-100 text-red-600 p-4 rounded-full shadow-lg">
              <FaLock className="text-3xl" />
            </div>
          </div>

          {/* Heading & Text */}
          <h1 className="text-4xl font-bold text-gray-900 mb-3 font-ovo">
            Confidential Project
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            This project is protected by a confidentiality agreement and cannot
            be shared publicly. However, I’d love to talk about the challenges,
            design process, and technologies used.
          </p>

          {/* Contact Me Button */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-gray-800 border border-gray-500 rounded-full font-ovo text-base text-white hover:bg-gray-700 transition"
            >
              <span>Contact me</span>
              <GoArrowUpRight className="text-xl" />
            </Link>

            {/* Go Back Button */}
            <Link
              href="/#work"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 border border-gray-500 rounded-full font-ovo text-base text-gray-800 hover:bg-gray-200 transition"
            >
              <IoArrowBack className="text-lg" />
              <span>Go Back</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
