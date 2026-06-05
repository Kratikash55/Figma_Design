import { motion } from "framer-motion";

import SectionImage from "../assets/images/Section2-Image.png";

import RegulatoryIcon from "../assets/images/Regulatory Clarity.png";
import HassleIcon from "../assets/images/Hassle-Free Filings Clarity.png";
import RiskIcon from "../assets/images/Risk Protection.png";

import Vector1 from "../assets/images/Vector1.png";
import Vector2 from "../assets/images/Vector2.png";

const WhyCompliance = () => {
  const cards = [
    {
      icon: RegulatoryIcon,
      title: "Regulatory Clarity",
      desc: "We Decode Complex Compliance Rules Into Simple, Actionable Steps.",
    },
    {
      icon: HassleIcon,
      title: "Hassle-Free Filings Clarity",
      desc: "From Registration To Ongoing Reporting—We Manage It End-To-End.",
    },
    {
      icon: RiskIcon,
      title: "Risk Protection",
      desc: "Stay Ahead Of Audits, Inspections, And Compliance Gaps With Proactive Support.",
    },
  ];

  return (
    <section className="relative max-w-[1240px] mx-auto px-5 py-12 lg:py-14 mt-6 lg:mt-16">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
        <motion.h2
          className="text-center lg:text-left text-[34px] leading-[48px] lg:text-[48px] lg:leading-[70px] font-semibold text-black"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Why <span className="text-[#4356D6]">Compliance Matters</span>
          <br />
          For Research Analysts
        </motion.h2>

        <motion.p
          className="text-center lg:text-left text-[18px] leading-[32px] text-black max-w-[594px] mx-auto lg:mx-0"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          In Today's Regulatory Environment, Even A Small Oversight Can Lead To
          Penalties, Reputational Risks, And Loss Of Client Trust. We Help
          Research Analysts And Firms Navigate Complex Compliance Requirements
          So They Can Focus On Delivering High-Quality Research Without Worry.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 mt-24 items-start">
        <div className="relative flex justify-center lg:justify-start">
          <motion.img
            src={Vector2}
            alt=""
            className="absolute lg:block right-[-1px] top-[-150px] w-12 z-10"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.img
            src={SectionImage}
            alt="Compliance Section"
            className="w-full max-w-[390px] lg:max-w-[500px]"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          />

          <motion.img
            src={Vector1}
            alt=""
            className="absolute hidden lg:block left-[-150px] bottom-[-50px] w-[110px] z-10"
            animate={{ rotate: [0, 3, 0, -3, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="space-y-6 lg:space-y-[30px]">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className="bg-white border border-[#E5E5E5] rounded-[6px] px-6 py-5 flex gap-5 min-h-[109px] transition duration-300 hover:shadow-lg hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
            >
              <img
                src={card.icon}
                alt=""
                className="w-7 h-7 object-contain mt-1"
              />

              <div>
                <h3 className="text-[20px] font-medium text-black">
                  {card.title}
                </h3>

                <p className="mt-2 text-[18px] leading-[32px] text-black">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyCompliance;