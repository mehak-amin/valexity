import { useState } from "react";
import teamMashar from "../assets/teamMashar.png";
import WhyMashar from "../assets/WhyMashar.png";
import whyMasharCircle from "../assets/whyMasharCircle.svg";
import TestimonialsSlider from "../components/TestimonialsSlider";
import LeadersSection from "../components/logos";
import TrainingSection from "../components/TrainingSection";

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

          <button
            className="group flex items-center gap-2 border py-2 px-4 tracking-wide text-lg rounded-xl duration-700 transition-all
                 hover:bg-[linear-gradient(90deg,#0F1C80_70%,#FF7C02_100%)] hover:pr-7 mx-auto"
          >
            → REQUEST A CUSTOM WORKSHOP{" "}
            <span className="flex items-center transition-all duration-700 group-hover:translate-x-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="M10.9445 6.08298L6.53972 1.55897C6.35994 1.37432 6.27364 1.15889 6.28083 0.912684C6.28802 0.666479 6.38181 0.451052 6.5622 0.266397C6.74198 0.0971327 6.95173 0.00849819 7.19145 0.000496864C7.43116 -0.00750446 7.64091 0.0811291 7.8207 0.266397L13.7536 6.35996C13.8435 6.45229 13.9074 6.55231 13.9451 6.66002C13.9829 6.76774 14.0011 6.88315 13.9999 7.00625C13.9987 7.12935 13.9799 7.24476 13.9433 7.35247C13.9068 7.46019 13.8432 7.56021 13.7527 7.65254L7.8198 13.7461C7.65499 13.9154 7.44884 14 7.20133 14C6.95383 14 6.74048 13.9154 6.5613 13.7461C6.38151 13.5614 6.29162 13.342 6.29162 13.0878C6.29162 12.8336 6.38151 12.6145 6.5613 12.4304L10.9445 7.92952L0.898933 7.92952C0.644237 7.92952 0.430592 7.84088 0.257997 7.66362C0.0854025 7.48635 -0.000596046 7.26723 2.86102e-06 7.00625C0.000602722 6.74527 0.0868998 6.52584 0.258895 6.34796C0.430891 6.17008 0.644237 6.08175 0.898933 6.08298L10.9445 6.08298Z"
                  fill="white"
                />
              </svg>
            </span>
          </button>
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

          <button
            className="group flex items-center gap-2 border py-2 px-4 tracking-wide text-lg rounded-xl duration-700 transition-all
                 hover:bg-[linear-gradient(90deg,#0F1C80_70%,#FF7C02_100%)] hover:pr-7 mx-auto"
          >
            CONTACT OUR TEAM
            <span className="flex items-center transition-all duration-700 group-hover:translate-x-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="M10.9445 6.08298L6.53972 1.55897C6.35994 1.37432 6.27364 1.15889 6.28083 0.912684C6.28802 0.666479 6.38181 0.451052 6.5622 0.266397C6.74198 0.0971327 6.95173 0.00849819 7.19145 0.000496864C7.43116 -0.00750446 7.64091 0.0811291 7.8207 0.266397L13.7536 6.35996C13.8435 6.45229 13.9074 6.55231 13.9451 6.66002C13.9829 6.76774 14.0011 6.88315 13.9999 7.00625C13.9987 7.12935 13.9799 7.24476 13.9433 7.35247C13.9068 7.46019 13.8432 7.56021 13.7527 7.65254L7.8198 13.7461C7.65499 13.9154 7.44884 14 7.20133 14C6.95383 14 6.74048 13.9154 6.5613 13.7461C6.38151 13.5614 6.29162 13.342 6.29162 13.0878C6.29162 12.8336 6.38151 12.6145 6.5613 12.4304L10.9445 7.92952L0.898933 7.92952C0.644237 7.92952 0.430592 7.84088 0.257997 7.66362C0.0854025 7.48635 -0.000596046 7.26723 2.86102e-06 7.00625C0.000602722 6.74527 0.0868998 6.52584 0.258895 6.34796C0.430891 6.17008 0.644237 6.08175 0.898933 6.08298L10.9445 6.08298Z"
                  fill="white"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExplorePrograms;
