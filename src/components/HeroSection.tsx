import { motion } from "framer-motion";
import hero_illustration from "../assets/hero-illustration.png";
import MainButton from "./MainButton";

const HeroSection = () => {
  //  handlers
  const handlePrimaryBtnClick = () => {
    alert("Hello, you click Get Started Button");
  };

  const handleSecondaryBtnClick = () => {
    alert("Hello, you click Watch Demo Button");
  };

  // buttons array
  const btns = [
    {
      btnTitle: "Get Started",
      btnStyle: "text-white bg-gradient-to-r from-blue-500 to-indigo-500",
      handleBtnClick: handlePrimaryBtnClick,
    },

    {
      btnTitle: "Watch Demo",
      btnStyle: "border border-indigo-400 text-indigo-600",
      handleBtnClick: handleSecondaryBtnClick,
    },
  ];

  return (
    <section className="flex justify-center items-center min-h-screen bg-gray-50">
      <div
        className="flex flex-col lg:flex-row justify-between items-center gap-5
      px-6 py-12 lg:px-16 lg:py-14 mx-2.5 sm:mx-5 lg:mx-10 my-2.5 sm:my-5
      rounded-2xl shadow-lg bg-white"
      >
        {/* Left Column */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="max-lg:text-center text-3xl md:text-4xl lg:text-5xl font-bold">
            UNLOCK YOUR CREATIVE FLOW
          </h1>

          <p className="max-lg:text-center text-xl text-gray-600 mt-5">
            Simplify your projects, collaborate effortlessly, and bring ideas to
            life with our intuitive platform
          </p>

          <div className="mt-5 lg:mt-10 flex max-lg:justify-center max-sm:flex-col gap-2.5 md:gap-4">
            {btns.map((btn, index) => (
              <MainButton key={index} {...btn} />
            ))}
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <img
            src={hero_illustration}
            alt="hero_illustration"
            className="max-w-full object-contain duration-300 hover:shadow-xl hover:rounded-xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
