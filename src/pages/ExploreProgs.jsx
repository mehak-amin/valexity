import { useState } from "react";
import teamMashar from "../assets/team-mashar.png";
import WhyMashar from "../assets/why-mashar.png";
import whyMasharCircle from "../assets/why-mashar-circle.svg";
import TestimonialsSlider from "../components/TestimonialsSlider";
import LeadersSection from "../components/logos";
import TrainingSection from "../components/TrainingSection";
import ArrowButton from "../components/Arrowbutton";

const ExplorePrograms = () => {
  const [activeTab, setActiveTab] = useState("training");

  return (
    <div className="font-spartan">
      {/* Header Section */}
      <header className="relative h-[400px] flex flex-col justify-center items-center text-white text-center p-8">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${WhyMashar})` }}
        >
          <div className="absolute inset-0 bg-black opacity-70"></div>
        </div>
        <div className="relative z-10 tracking-wider">
          <h1 className="md:text-5xl mb-4">
            A Living Framework for Lasting <br /> Transformation
          </h1>
          <div className="flex justify-center items-center space-x-2 text-lg mt-10">
            <span>Home</span>
            <span className="mx-4 text-2xl">&gt;</span>
            <span>Our Signature</span>
          </div>
        </div>

        {/* Tab Navigation inside header (overlay) */}
        <div className="absolute tracking-wider flex-initial -bottom-12 left-1/2 -translate-x-1/2 bg-primary text-xl text-white shadow-md flex justify-center rounded-lg whitespace-nowrap overflow-hidden">
          <button
            className={`px-5 py-8 rounded-lg ${
              activeTab === "training" ? "bg-[#FF7C02]" : "hover:text-secondary"
            }`}
            onClick={() => setActiveTab("training")}
          >
            TRAINING PROGRAMS
          </button>
          <button
            className={`px-5 py-8 rounded-lg ${
              activeTab === "coaching" ? "bg-[#FF7C02]" : "hover:text-secondary"
            }`}
            onClick={() => setActiveTab("coaching")}
          >
            COACHING PROGRAMS
          </button>
          <button
            className={`px-5 py-8 rounded-lg ${
              activeTab === "mentoring"
                ? "bg-[#FF7C02]"
                : "hover:text-secondary"
            }`}
            onClick={() => setActiveTab("mentoring")}
          >
            MENTORING & SUPERVISION
          </button>
          <button
            className={`px-5 py-8 rounded-lg ${
              activeTab === "assessment"
                ? "bg-[#FF7C02]"
                : "hover:text-secondary"
            }`}
            onClick={() => setActiveTab("assessment")}
          >
            ASSESSMENT TOOLS
          </button>
        </div>
      </header>

      {/* Signature Approach Section */}
      {activeTab && <TrainingSection activeTab={activeTab} />}

      {/* custom solutions */}
      <div
        className="font-spartan relative px-20 py-12 flex justify-center items-center text-center text-white overflow-hidden"
        style={{
          background:
            "radial-gradient(60.63% 609.29% at 50% 50%, #0F1C80 44.56%, #FF7C02 100%)",
        }}
      >
        <div className="absolute top-[-25px] left-1 ">
          <img
            src={whyMasharCircle}
            alt="Background Decorative"
            className="w-[100px] "
          ></img>
        </div>
        <div className="relative z-10 p-6 max-w-4xl ">
          <h1 className="text-5xl font-medium mb-2  tracking-wide">
            Custom <span className="text-secondary">Solutions</span>
          </h1>
          <div className="my-3 w-80 flex justify-center items-center mx-auto">
            {/* SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="237"
              height="15"
              viewBox="0 0 237 20"
              fill="none"
            >
              <path
                d="M4 16C81.8819 -0.647022 155.119 0.66037 233 16"
                stroke="url(#paint0_linear_1951_6273)"
                stroke-width="7"
                stroke-linecap="round"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_1951_6273"
                  x1="4"
                  y1="10"
                  x2="233"
                  y2="10"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.7" stop-color="#EB8F03" />
                  <stop offset="0.71" stop-color="#D9D9D9" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h2 className="text-xl  font-poppins mb-6 tracking-wider">
            Designed <span className="text-secondary">Around You.</span> Built
            for Lasting Change.
          </h2>
          <p className="text-xl font-poppins leading-loose mb-12">
            Every organization is unique — so are our solutions. From leadership
            capacity to culture alignment, we design tailored programs that are
            relevant, interactive, and sustainable.
          </p>

          <div className="relative inline-flex  items-center group  tracking-wide ">
            <ArrowButton
              text=" → REQUEST A CUSTOM WORKSHOP "
              textSize="14px"
              fontWeight="500"
              className="border border-white"
            />{" "}
          </div>
        </div>
      </div>

      {/* what clients say */}
      <section className="pt-20 pb-32  px-6 md:px-10 bg-white text-center">
        <div className="text-center z-10 font-spartan relative">
          <h2 className="text-5xl font-medium flex justify-center items-center">
            What{" "}
            <span className="text-[#FF7C02] ml-2 relative">
              Clients Say{" "}
              <svg
                className="absolute left-[-17px] bottom-[-14px] w-[calc(100%-48px)] h-[20px] overflow-visible"
                viewBox="0 0 250 60"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    id="curveGradient"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="54.8%" stopColor="#000000" />
                    <stop offset="54.81%" stopColor="#0038F0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,50 Q125,0 250,50"
                  stroke="url(#curveGradient)"
                  strokeWidth="15"
                  fill="transparent"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <div className="mt-6 ">Real results. Real voices.</div>
        </div>
        <div className="-mt-8">
          {" "}
          {/* add some spacing before slider if needed */}
          <TestimonialsSlider />
        </div>{" "}
      </section>

      {/* logos of leaders */}
      <section className=" -mt-10 pb-20 text-center relative ">
        {/* Background Rings (Top Left) */}
        {/* <div className="absolute  top-60  left-[-140px] z-0  pointer-events-none">
          <div
            className="absolute rounded-full"
            style={{
              position: "absolute",
              width: "138.76px",
              height: "136.43px",
              top: "-142.51px",
              left: "412.76px",
              opacity: 0.04,
              borderWidth: "11px",
              borderStyle: "solid",
              borderColor: "#0F1C80",
              borderRadius: "100px",
              boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
            }}
          ></div>

          <div
            className="absolute rounded-full"
            style={{
              position: "absolute",
              width: "170.73px",
              height: "126.57px",
              top: "-153px",
              left: "328px",
              transform: "rotate(-233.73deg)",
              opacity: 0.04,
              borderWidth: "11px",
              borderStyle: "solid",
              borderColor: "#0F1C80",
              borderRadius: "100px",
              boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
            }}
          ></div>
        </div> */}
        <LeadersSection />
      </section>

      {/* where to start */}
      <div
        className="font-spartan relative px-20 py-12 flex justify-center items-center text-center text-white overflow-hidden"
        style={{
          background:
            "radial-gradient(60.63% 609.29% at 50% 50%, #0F1C80 44.56%, #FF7C02 100%)",
        }}
      >
        <div className="absolute top-[-25px] left-1 ">
          <img
            src={whyMasharCircle}
            alt="Background Decorative"
            className="w-[100px] "
          ></img>
        </div>
        <div className="relative z-10 p-6 max-w-4xl ">
          <h1 className="text-5xl font-medium mb-4 tracking-wide">
            Not Sure <span className="text-secondary">Where to Start?</span>
          </h1>
          <div className="my-3 w-80 flex justify-center items-center mx-auto">
            {/* SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="237"
              height="15"
              viewBox="0 0 237 20"
              fill="none"
            >
              <path
                d="M4 16C81.8819 -0.647022 155.119 0.66037 233 16"
                stroke="url(#paint0_linear_1951_6273)"
                stroke-width="7"
                stroke-linecap="round"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_1951_6273"
                  x1="4"
                  y1="10"
                  x2="233"
                  y2="10"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.7" stop-color="#EB8F03" />
                  <stop offset="0.71" stop-color="#D9D9D9" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h2 className="text-xl  font-poppins mb-6 tracking-wider">
            Let’s explore the right path together—whether it’s a signature
            program or a custom solution.
          </h2>
          <p className="text- font-poppins leading-loose mb-12">
            Clarity Begins with a Conversation.
          </p>

          <div className="relative inline-flex  items-center group  tracking-widest  ">
            <ArrowButton
              text="CONTACT OUR TEAM"
              textSize="16px"
              className="border-white border "
            />{" "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplorePrograms;
