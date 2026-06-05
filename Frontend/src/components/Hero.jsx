import { motion } from "framer-motion";

import BannerImage from "../assets/images/Banner Image.png";
import CheckSign from "../assets/images/check-sign.png";
import Vector1 from "../assets/images/Vector1.png";
import UnderlineVector from "../assets/images/underline-Vector.png";

const Hero = () => {
  const points = [
    "End-To-End Compliance Support",
    "Regulatory Filings Made Simple",
    "Tailored Solutions For Independent Analysts & Firms",
  ];

  return (
    <section className="max-w-[1240px] mx-auto px-5 pt-10 lg:pt-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="max-w-[620px] text-[38px] leading-[48px] lg:text-[64px] lg:leading-[85px] font-bold text-black">
            Simplifying
            <br />

            <span className="relative inline-block text-[#4356D6]">
              Compliance

              <img
                src={UnderlineVector}
                alt=""
                className="absolute left-0 bottom-0 w-full pointer-events-none"
              />
            </span>

            {" "}For
            <br />
            Research Analysts
          </h1>

          <p className="mt-6 max-w-[620px] text-[18px] leading-[32px] text-black">
            Stay Focused On Your Insights—We'll Handle The Compliance.
            Our Expert Solutions Ensure Your Research Practices Meet Every
            Regulatory Requirement With Confidence And Ease
          </p>

          <div className="mt-8 space-y-4">
            {points.map((point, index) => (
              <motion.div
                key={point}
                className="flex items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.2,
                }}
              >
                <img src={CheckSign} alt="" />
                <span>{point}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="h-[46px] px-8 bg-[#4356D6] text-white rounded-md border border-[#4356D6] hover:bg-white hover:text-[#4356D6] transition"
            >
              Get Started
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="h-[46px] px-8 bg-white text-[#4356D6] rounded-md border border-[#4356D6] hover:bg-[#4356D6] hover:text-white transition"
            >
              Book A Consultation
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="relative flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img
            src={Vector1}
            alt=""
            className="absolute top-0 left-0 w-28 hidden lg:block"
            animate={{ y: [0, -10, 0] }}
          />

          <motion.img
            src={BannerImage}
            alt="Banner"
            className="w-full max-w-[600px]"
            animate={{ y: [0, -8, 0] }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;