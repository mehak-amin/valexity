import whyMashar from "../assets/oursigHero.png";
import teamMashar from "../assets/teamMashar.png";
import signitureGif from "../assets/aeb7d238c48df99c249a74c95e829285332bc6d1.gif";
import squareAnimation from "../assets/squareAnimation.gif";
import StepsNew from "../components/steps";
import oursigimage from "../assets/whyMashar.png";
import whyMasharCircle from "../assets/whyMasharCircle.svg";

export default function OurSignature() {
  return (
    <div>
      {/* Header Section */}
      <header className="relative h-[400px] flex flex-col justify-center items-center text-white text-center p-8">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${whyMashar})` }}
        >
          <div className="absolute inset-0 bg-black opacity-70"></div>
        </div>
        <div className="relative z-10 tracking-widest font-normal font-spartan">
          <h1 className=" md:text-5xl  mb-4 ">
            A Living Framework for Lasting <br></br>Transformation.
          </h1>
          <div className="flex justify-center items-center space-x-2 text-lg mt-10">
            <span>Home</span>
            <span className="mx-4 text-2xl ">&gt;</span>
            <span>Our Signiture</span>
          </div>
        </div>
      </header>

      {/*our signature */}
      <div className="relative">
        {" "}
        <img
          src={signitureGif}
          alt="Signature Gif"
          className="absolute top-[10px] left-[29rem] w-[180px] opacity-5 pointer-events-none z-50"
        />
        <section className="bg-white pt-24 mx-auto max-w-7xl relative pb-20 font-spartan px-4 md:px-20 lg:pr-36 flex flex-col lg:flex-row items-center justify-between space-y-10 lg:space-y-0 lg:space-x-12">
          {" "}
          <div className="absolute -top-2 -left-24 z-0 pointer-events-none">
            <div className="relative w-[160px] h-[160px]">
              {/* Orange Circle */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  opacity: 0.3,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "#FF7C02",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>

              {/* Square Animation centered inside */}
              <img
                src={squareAnimation}
                alt="Goals Animation"
                className="absolute top-1/2 left-1/2 w-40 h-40 -translate-x-1/2 -translate-y-1/2 rotate-45 opacity-50"
              />
            </div>
          </div>
          <div className="lg:w-[400px] text-left tracking-wide">
            <h2 className="text-[45px] font-medium  tracking-wider">
              Our <span className="text-[#FF7C02]"> Signature</span>{" "}
              <span className="text-[#0F1C80]">Approach</span>
            </h2>
            <div className="mb-6 w-80 mt-[-8px] ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="100%"
                height="16"
                viewBox="0 0 236 20"
                fill="none"
              >
                <path
                  d="M3.5 16C81.3819 -0.647022 154.619 0.66037 232.5 16"
                  stroke="url(#paint0_linear_1951_6236)"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_1951_6236"
                    x1="115.809"
                    y1="4"
                    x2="115.809"
                    y2="16"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0.547977" stopColor="#2B3476" />
                    <stop offset="0.548077" stopColor="#FF7C02" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <p className=" text-[15px] leading-snug mb-10 ">
              The Mashar Method - Where Insight Meets Impact Transformation at
              Mashar is personal, purposeful, and deeply human. We blend global
              standards with cultural intelligence to create learning
              experiences that truly last.
            </p>

            <button
              className="bg-primary text-white px-4 py-3  font-spartan rounded-lg shadow-md font-medium transition-all duration-500 
             hover:bg-[linear-gradient(90deg,#0F1C80_70%,#FF7C02_100%)] 
             hover:pr-8"
            >
              EXPLORE OUR SIGNATURE EXPERIENCE →
            </button>
          </div>
          <div className="flex justify-center relative">
            {/* Container matching image size */}
            <div className="relative rounded-[32px] ">
              {/* Radial Gradient Background */}
              <div
                className="absolute z-0"
                style={{
                  borderRadius: "32px",
                  border: "1px solid #000",
                  background:
                    "radial-gradient(609.29% 60.63% at 50% 50%, #0F1C80 44.56%, #FF7C02 100%)",
                  width: "410px", // slightly larger for translate
                  height: "460px",
                  top: "-50px",
                  left: "50px",
                  transform: " rotate(90deg) ",
                }}
              ></div>

              {/* Image on top */}
              <div className="relative z-10 w-full h-full">
                <img
                  src={teamMashar}
                  alt="A team of diverse people giving a high five"
                  className="w-[460px] h-[410px] object-cover rounded-[32px] shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* our method */}
      <section className="px-6 md:px-12 py-16 bg-white flex flex-col md:flex-row items-center gap-24 mx-auto max-w-7xl">
        {/* LEFT: Images */}
        <div className="relative  flex justify-start z-20">
          <img
            src="src\assets\Frame 1000002297 (3).svg"
            alt="Team Collaboration"
            className="rounded-xl w-[300px] md:w-[480px] "
          />
          {/* Right: Animation (absolutely positioned) */}
          <div className="absolute -right-16 top-96 -mt-16 lg:-mt-24 opacity-65">
            <img
              src={squareAnimation}
              alt="Goals Animation"
              className="w-40 h-40 object-contain rotate-45"
            />
          </div>
        </div>

        {/* RIGHT: Text Content */}
        <div className="md:w-1/2 text-center relative md:text-left z-10">
          {/* Background Rings (Top Left) */}
          <div className="absolute  top-5  left-0 z-0  pointer-events-none">
            <div
              className="absolute rounded-full"
              style={{
                position: "absolute",
                width: "138.76px",
                height: "136.43px",
                top: " -101.51px",
                left: " -96.76px",
                opacity: 0.04,
                borderWidth: "11px",
                borderStyle: "solid",
                borderColor: "#FF7C02",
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
                top: "-124px",
                left: "-169px",
                transform: "rotate(-233.73deg)",
                opacity: 0.04,
                borderWidth: "11px",
                borderStyle: "solid",
                borderColor: "#FF7C02",
                borderRadius: "100px",
                boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
              }}
            ></div>
          </div>
          <h2 className="text-3xl md:text-[46px] font-medium mb-8 leading-tight font-spartan relative inline-block">
            Why <span className="text-primary">Our Method</span>
            <br />
            <span className="text-secondary relative inline-block">
              Stand Apart
              <svg
                className="absolute left-[131px] bottom-[-14px] w-[calc(100%-100px)] h-[20px] overflow-visible"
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
                    <stop offset="54.8%" stopColor="#0F1C80" />
                    <stop offset="54.81%" stopColor="#FF7C02" />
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

          <p className="font-poppins text-[14px] mb-6">
            Mashar’s methodology isn’t one-size-fits-all — it’s a living
            framework, scientifically grounded, culturally adaptable, and
            emotionally intelligent.
            <br />
            <br /> Whether we’re working with C-suite leaders, high-potential
            teams, or major change initiatives, our approach is:
          </p>

          <ul className="text-left space-y-4  mb-1">
            <li className="flex  items-start gap-3">
              {/* Icon */}
              <span className=" text-secondary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  className="stroke-current"
                >
                  <path
                    d="M5 14.5C5 14.5 6.5 14.5 8.5 18C8.5 18 14.0588 8.83333 19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {/* Text Block */}
              <p className=" text-secondary  font-poppins text-[20px] font-semibold ">
                Globally Validated
              </p>
            </li>

            <li className="flex items-start gap-3">
              <span className=" text-secondary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  className="stroke-current"
                >
                  <path
                    d="M5 14.5C5 14.5 6.5 14.5 8.5 18C8.5 18 14.0588 8.83333 19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className=" text-secondary  font-poppins text-[20px] font-semibold ">
                Locally Relevant
              </p>
            </li>

            <li className="flex  items-start gap-3">
              <span className="  text-secondary ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  className="stroke-current"
                >
                  <path
                    d="M5 14.5C5 14.5 6.5 14.5 8.5 18C8.5 18 14.0588 8.83333 19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className=" text-secondary  font-poppins text-[20px] font-semibold ">
                Deeply Human-Centered
              </p>
            </li>
          </ul>

          {/* CTA Button */}
          <button
            className="bg-primary text-white px-5 py-3 rounded-[12px]  mt-10 ml-12 transition-all duration-500 
                  hover:bg-[linear-gradient(90deg,#0F1C80_70%,#FF7C02_100%)] 
                  hover:pr-9"
          >
            START YOUR GROWTH →
          </button>
        </div>
      </section>
      {/*  how we work */}

      <section className="px-6 md:px-16 lg:px-24 py-12 mx-auto max-w-7xl">
        {/* Title */}
        <div className="text-left mb-12 font-spartan">
          <h2 className="text-3xl md:text-[46px] font-medium tracking-wide">
            How We{" "}
            <span className="text-orange-500 relative inline-block">
              Work
              <svg
                className="absolute left-[-15px] bottom-[-27px] w-[calc(100%+54px)] h-[20px] overflow-visible"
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
              </svg>{" "}
            </span>
          </h2>
        </div>

        {/* Description */}
        <p className="max-w-lg font-poppins text-[13px] tracking-wide  leading-relaxed text-left mb-12">
          At Mashar, insight becomes action. Our approach blends ICF coaching
          competencies, neuroscience, and adult learning theory to turn
          development into real results. Every journey is tailored — because no
          two growth paths are the same.
          <br />
          This is how meaningful growth begins—and how it lasts.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left Cards */}
          <div className="space-y-5 tracking-wide">
            {/* Card 1 */}
            <div className="relative rounded-lg shadow-md px-6 py-8 flex gap-4 items-center border-l-4 border-secondary transition-all duration-500 hover:border-primary group overflow-hidden bg-[#EFEFEF]">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[linear-gradient(269.6deg,#FFFFFF_0.35%,rgba(70,86,206,0.3)_99.65%)]"></div>

              {/* Content */}
              <div className="relative flex gap-4 items-center">
                <div className="bg-[#E2E2E5] rounded-full p-3">
                  <img
                    src="src/assets/solar_cup-star-bold.svg"
                    alt="ICF"
                    className="w-8 h-8"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-primary font-poppins text-[14px] mb-1 transition-colors duration-300 group-hover:text-black group-hover:font-normal">
                    ICF Core Competencies
                  </h4>
                  <p className="text-[14px] font-poppins">
                    Professional coaching standards
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative rounded-lg shadow-md px-6 py-8 flex gap-4 items-center border-l-4 border-secondary transition-all duration-500 hover:border-primary group overflow-hidden bg-[#EFEFEF] group">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[linear-gradient(269.6deg,#FFFFFF_0.35%,rgba(70,86,206,0.3)_99.65%)]"></div>

              {/* Content */}
              <div className="relative flex gap-4 items-center">
                <div className="bg-[#E2E2E5] rounded-full p-3">
                  <img
                    src="src/assets/lucide_dna.svg"
                    alt="Neuroscience"
                    className="w-8 h-8"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-primary font-poppins text-[14px] mb-1 transition-colors duration-300 group-hover:text-black group-hover:font-normal">
                    NeuroScience
                  </h4>
                  <p className="text-[14px] font-poppins">
                    Brain-based learning principles
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative rounded-lg shadow-md px-6 py-8 flex gap-4 items-center border-l-4 border-secondary transition-all duration-500 hover:border-primary group overflow-hidden bg-[#EFEFEF]">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[linear-gradient(269.6deg,#FFFFFF_0.35%,rgba(70,86,206,0.3)_99.65%)]"></div>

              {/* Content */}
              <div className="relative flex gap-4 items-center">
                <div className="bg-[#E2E2E5] rounded-full p-3">
                  <img
                    src="src/assets/solar_cup-star-bold (1).svg"
                    alt="Adult Learning"
                    className="w-8 h-8"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-primary font-poppins text-[14px] mb-1 transition-colors duration-300 group-hover:text-black group-hover:font-normal">
                    Adult Learning Theory
                  </h4>
                  <p className="text-[14px] font-poppins">
                    Evidence-based education methods
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Floating Circles */}
          <div className="relative w-full h-[400px]">
            <div className="absolute  top-5  left-0 z-0  pointer-events-none">
              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "130.76px",
                  height: "130.43px",
                  top: " -199.51px",
                  left: "49.24px",
                  opacity: 0.04,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "#FF7C02",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>

              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "162.73px",
                  height: "119.57px",
                  top: "-223px",
                  left: "-21px",
                  transform: "rotate(-233.73deg)",
                  opacity: 0.04,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "#FF7C02",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>
            </div>

            <div className="absolute right-16 -top-16 -mt-16 lg:-mt-24 opacity-65">
              <img
                src={squareAnimation}
                alt="Goals Animation"
                className="w-36 h-36 object-contain rotate-45"
              />
            </div>
            {/* Circle 1 */}
            <div className="absolute top-0 left-28 flex flex-col items-center border-conic-b">
              <div className="bg-indigo-900 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-md animate-float-fast">
                <img
                  src="src/assets/sigicon.svg"
                  alt="icon"
                  className="w-6 h-6"
                />
              </div>
            </div>
            {/* Circle 2 */}
            <div className="absolute top-10 right-12 flex flex-col items-center border-conic-b">
              <div className="bg-orange-500 text-white w-20 h-20 flex items-center justify-center rounded-full shadow-md animate-float">
                <img
                  src="src/assets/trophyBlue.svg"
                  alt="icon"
                  className="w-8 h-8"
                />
              </div>
            </div>
            {/* Circle 3 */}
            <div className="absolute top-28 left-40 flex flex-col items-center border-conic-b">
              <div className="bg-indigo-900 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-md animate-float">
                <img
                  src="src/assets/lucide_dna.svg"
                  alt="icon"
                  className="w-6 h-6"
                />
              </div>
            </div>
            {/* Circle 4 */}
            <div className="absolute top-28 left-10 flex flex-col items-center border-conic-b">
              <div className="bg-orange-500 text-white w-20 h-20 flex items-center justify-center rounded-full shadow-md animate-float">
                <img
                  src="src/assets/trophyBlue.svg"
                  alt="icon"
                  className="w-8 h-8"
                />
              </div>
            </div>
            {/* Circle 5 */}
            <div className="absolute top-64 left-12 flex flex-col items-center border-conic-b">
              <div className="bg-indigo-900 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-md animate-float-fast">
                <img
                  src="src/assets/lucide_dna.svg"
                  alt="icon"
                  className="w-6 h-6"
                />
              </div>
            </div>
            {/* Circle 6 */}
            <div className="absolute bottom-16 right-32 flex flex-col items-center border-conic-b">
              <div className="bg-indigo-900 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-md animate-float-slow">
                <img
                  src="src/assets/lucide_dna.svg"
                  alt="icon"
                  className="w-6 h-6"
                />
              </div>
            </div>
            {/* Circle 7 */}
            <div className="absolute bottom-36 left-60 flex flex-col items-center border-conic-b">
              <div className="bg-orange-500 text-white w-20 h-20 flex items-center justify-center rounded-full shadow-md animate-float-fast">
                <img
                  src="src/assets/trophyBlue.svg"
                  alt="icon"
                  className="w-8 h-8"
                />
              </div>
            </div>
            {/* Circle 8 */}
            <div className="absolute bottom-36 right-10 flex flex-col items-center border-conic-b">
              <div className="bg-indigo-900 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-md animate-float-slow">
                <img
                  src="src/assets/sigicon.svg"
                  alt="icon"
                  className="w-6 h-6"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* growth path */}

      <div className="max-w-7xl flex flex-col items-center px-36 mx-auto py-8 ">
        <div className="relative flex justify-center items-center mb-16">
          {/* Lock on the left */}
          <img
            src="src\assets\netwotkgif.gif"
            className="w-[120px] absolute left-[20%] md:left-[-170px] mt-20 opacity-80 "
            alt="lock"
          />

          {/* Heading */}
          <h2 className="text-2xl md:text-[46px] font-medium tracking-wide relative ml-12">
            Our 5-Step{" "}
            <span className="text-secondary relative inline-block">
              Growth Path{" "}
              <svg
                className="absolute left-[-92px] bottom-[-37px] w-[calc(100%-105px)] h-[20px] overflow-visible"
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
            {/* Background Rings (Top Left) */}
            <div className="absolute  top-5  left-0 z-0  pointer-events-none">
              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "155.76px",
                  height: "152.43px",
                  top: "123.49px",
                  left: "493.24px",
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
                  width: "178.73px",
                  height: "130.57px",
                  top: " 105px",
                  left: "417px",
                  transform: "rotate(-233.73deg)",
                  opacity: 0.04,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "#0F1C80",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>
            </div>
          </h2>
        </div>

        {/* Steps */}
        <StepsNew />
      </div>

      {/* img */}
      <section className="relative h-[400px] flex flex-col justify-center items-center text-white text-center p-8">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${oursigimage})` }}
        >
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>
      </section>

      {/* tools unlock */}

      <section>
        <div className="flex flex-col items-center justify-center py-20 px-4">
          {/* Heading with Lock */}
          <div className="relative flex justify-center items-center mb-16">
            {/* Lock on the left */}
            <img
              src="src/assets/lock.gif"
              className="w-[80px] absolute left-[20%] md:left-[-150px] mt-4"
              alt="lock"
            />

            {/* Centered Text */}
            <h2 className="text-2xl md:text-[46px] font-medium font-spartan text-center">
              Tools that Unlock{" "}
              <span className="text-secondary relative">
                Insight{" "}
                <svg
                  className="absolute left-[-21px] bottom-[-27px] w-[calc(100%+24px)] h-[20px] overflow-visible"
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
                </svg>{" "}
              </span>
            </h2>
          </div>

          {/* Subtitle */}
          <p className="text-[14px]  font-poppins text-center mb-10">
            We diagnose before we design, using globally validated assessments
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl px-[120px] w-full mx-auto items-start">
            {/* Card 1 */}
            <div className="group bg-[#F6F6F6] shadow-[0px_4px_13px_0px_#00000040] rounded-[12px] text-center overflow-hidden transition-all duration-700">
              {/* Top content */}
              <div className="px-9 py-12">
                <h3 className="text-secondary font-semibold font-poppins text-[32px] mb-3">
                  GEDI
                </h3>
                <p className="text-black font-semibold font-poppins text-[20px]">
                  20-minute Assessment
                </p>
              </div>

              {/* Expanding content (no shadow applied here) */}
              <div className="max-h-0 group-hover:max-h-[240px] transition-all duration-1000 ease-in-out bg-[linear-gradient(269.6deg,#FFFFFF_0.35%,rgba(70,86,206,0.3)_99.65%)] px-6 overflow-hidden">
                <div className="py-6 text-black font-poppins">
                  <p className="leading-relaxed">
                    A tool revealing how executive teams engage, lead, and
                    perform. See what’s helping—or hindering—your leadership
                    team.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group bg-[#F6F6F6] shadow-[0px_4px_13px_0px_#00000040] rounded-[12px] text-center overflow-hidden transition-all duration-700">
              <div className="px-9 py-12">
                <h3 className="text-secondary font-semibold font-poppins text-[32px] mb-3">
                  TAWDI
                </h3>
                <p className="text-black font-semibold font-poppins text-[20px]">
                  10-minute Assessment
                </p>
              </div>

              {/* Expanding content */}
              <div className="max-h-0 group-hover:max-h-[240px] transition-all duration-1000 ease-in-out bg-[linear-gradient(269.6deg,#FFFFFF_0.35%,rgba(70,86,206,0.3)_99.65%)] px-6 overflow-hidden">
                <div className="py-6 text-black font-poppins">
                  <p className="leading-relaxed">
                    A tool mapping team patterns, communication styles, and
                    collaboration strengths. Because knowing how your team
                    thinks is the first step to changing how it works.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Philosophy */}
      <section className="w-full py-16 px-6 md:px-16 text-center relative">
        {/* Background Rings (Top Left) */}
        <div className="absolute  top-5  left-0 z-0  pointer-events-none">
          <div
            className="absolute rounded-full"
            style={{
              position: "absolute",
              width: "124.76px",
              height: "121.43px",
              top: "87.49px",
              left: "155.24px",
              opacity: 0.05,
              borderWidth: "11px",
              borderStyle: "solid",
              borderColor: "#FF7C02",
              borderRadius: "100px",
              boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
            }}
          ></div>

          <div
            className="absolute rounded-full"
            style={{
              position: "absolute",
              width: "155.73px",
              height: "113.57px",
              top: "63px",
              left: "87px",
              transform: "rotate(-233.73deg)",
              opacity: 0.05,
              borderWidth: "11px",
              borderStyle: "solid",
              borderColor: "#FF7C02",
              borderRadius: "100px",
              boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
            }}
          ></div>
        </div>
        {/* Heading */}
        <h2 className="text-3xl md:text-[46px] font-medium font-spartan mb-12">
          Our Learning{" "}
          <span className="text-orange-500 relative">
            Philosophy{" "}
            <svg
              className="absolute left-[27px] bottom-[-33px] w-[calc(100%-10px)] h-[20px] overflow-visible"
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
            </svg>{" "}
          </span>
        </h2>
        <p className="max-w-xl mx-auto font-poppins text-[14px] mb-20">
          We don’t just develop skills—we shape the inner life of leaders.
          Leadership begins from within, and real learning goes beyond the
          course.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {/* Card 1 */}
          <div className="rounded-xl px-4 py-16 transform hover:scale-[1.02] transition-all duration-300 hover:shadow-lg bg-[#EFEFEF] font-poppins text-center group hover:bg-white">
            <h3 className="font-medium text-[20px] mb-3 text-primary group-hover:text-secondary group-hover:underline">
              Self-Awareness
            </h3>
            <p className="text-[17px] tracking-wide">
              Lead authentically by knowing your values.
            </p>
          </div>

          {/* Card 2 (gray background) */}
          <div className="rounded-xl shadow-md px-4  py-16  transform hover:scale-[1.02] transition-all duration-300 hover:shadow-lg bg-white font-poppins text-center group">
            <h3 className="font-medium text-[20px] mb-3  text-primary group-hover:text-secondary   group-hover:underline ">
              Cultural Intelligence
            </h3>
            <p className="text-[17px] tracking-wide ">
              Honor context and embrace diversity
            </p>
          </div>

          {/* Card 3 (gray background) */}
          <div className="rounded-xl px-4 py-16 transform hover:scale-[1.02] transition-all duration-300 hover:shadow-lg bg-[#EFEFEF] font-poppins text-center group hover:bg-white">
            <h3 className="font-medium text-[20px] mb-3  text-primary group-hover:text-secondary   group-hover:underline ">
              Experiential Learning
            </h3>
            <p className="text-[17px] tracking-wide ">
              60% structured learning + 40% applied practice.
            </p>
          </div>

          {/* Card 4 */}
          <div className="rounded-xl shadow-md px-4  py-16  transform hover:scale-[1.02] transition-all duration-300 hover:shadow-lg bg-white font-poppins text-center group">
            <h3 className="font-medium text-[20px] mb-3  text-primary group-hover:text-secondary   group-hover:underline ">
              Purpose & Integrity
            </h3>
            <p className="text-[17px] tracking-wide ">
              Lead with joy, serve with ethics.
            </p>
          </div>
        </div>
      </section>

      {/* signature programs */}

      <section className="px-6 md:px-12 py-16 relative bg-white flex flex-col md:flex-row items-center gap-8 mx-auto max-w-7xl">
        {/* Circle + Square Animation together */}
        <div className="absolute top-0 -left-20 z-0 pointer-events-none">
          <div className="relative w-[166px] h-[166px]">
            {/* Orange Circle */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                opacity: 0.2,
                borderWidth: "11px",
                borderStyle: "solid",
                borderColor: "#FF7C02",
                borderRadius: "100px",
                boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
              }}
            ></div>

            {/* Square Animation centered inside */}
            <img
              src={squareAnimation}
              alt="Goals Animation"
              className="absolute top-1/2 left-1/2 w-36 h-36 -translate-x-1/2 -translate-y-1/2 rotate-45 opacity-60"
            />
          </div>
        </div>

        {/* LEFT: Images */}
        <div className="relative flex justify-start">
          {/* Main Image */}
          <img
            src="src/assets/medium-shot-smiley-islamic-couple-with-laptop-removebg-preview 1.svg"
            alt="Team Collaboration"
            className="w-[300px] md:w-[660px] mb-4"
          />

          {/* Overlay GIF (Top Right) */}
          <img
            src="src/assets/squareGif.gif"
            alt="Overlay Gif"
            className="absolute top-0 right-0 w-28 h-28 rotate-45"
          />
        </div>

        {/* RIGHT: Text Content */}
        <div className="md:w-1/2 text-center md:text-left relative">
          <h2 className="text-3xl md:text-[46px] font-medium mb-12 leading-tight font-spartan relative inline-block tracking-wideer">
            Signature &nbsp;
            <span className="text-secondary relative inline-block">
              Programs
              <svg
                className="absolute -left-[27px] bottom-[-21px] w-[calc(100%-15px)] h-[20px] overflow-visible"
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
                    <stop offset="54.8%" stopColor="#0F1C80" />
                    <stop offset="54.81%" stopColor="#FF7C02" />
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

          <div className="relative mb-10">
            <p className="font-poppins text-[14px]">
              Our flagship programs bring the Mashar methodology and philosophy
              to life—delivering customized, measurable, and high-impact
              experiences.
            </p>

            {/* Overlay GIF */}
            <img
              src="src/assets/f58205f4e47aba2ca0d2e44f1bbc6425c55084cc.gif"
              className="absolute -top-12 right-8 w-24 h-24 opacity-35"
              alt="Decorative Gif"
            />
          </div>

          <ul className="text-left space-y-4  mb-1 ">
            <li className="flex  items-start gap-6">
              {/* Icon */}
              <span className=" text-secondary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  className="stroke-current"
                >
                  <path
                    d="M5 14.5C5 14.5 6.5 14.5 8.5 18C8.5 18 14.0588 8.83333 19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {/* Text Block */}
              <p className="   font-poppins text-[20px] font-semibold ">
                An Authentic Leadership Journey
              </p>
            </li>

            <li className="flex items-start gap-6">
              <span className=" text-secondary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  className="stroke-current"
                >
                  <path
                    d="M5 14.5C5 14.5 6.5 14.5 8.5 18C8.5 18 14.0588 8.83333 19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="   font-poppins text-[20px] font-semibold ">
                Leading Through Teams
              </p>
            </li>

            <li className="flex  items-start gap-6">
              <span className="  text-secondary ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  className="stroke-current"
                >
                  <path
                    d="M5 14.5C5 14.5 6.5 14.5 8.5 18C8.5 18 14.0588 8.83333 19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="   font-poppins text-[20px] font-semibold ">
                Coach with Impact
              </p>
            </li>

            <li className="flex  items-start gap-6">
              <span className="  text-secondary ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  className="stroke-current"
                >
                  <path
                    d="M5 14.5C5 14.5 6.5 14.5 8.5 18C8.5 18 14.0588 8.83333 19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="   font-poppins text-[20px] font-semibold ">
                {" "}
                360° Culture Reset
              </p>
            </li>

            <li className="flex  items-start gap-6">
              <span className="  text-secondary ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="32"
                  height="32"
                  fill="none"
                  className="stroke-current"
                >
                  <path
                    d="M5 14.5C5 14.5 6.5 14.5 8.5 18C8.5 18 14.0588 8.83333 19 7"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="   font-poppins text-[20px] font-semibold ">
                {" "}
                Cultural Intelligence for Impact
              </p>
            </li>
          </ul>
          {/* Right: Animation (absolutely positioned) */}
          <div className="absolute -right-1 top-96 -mt-16 lg:-mt-24 opacity-65">
            <img
              src={squareAnimation}
              alt="Goals Animation"
              className="w-36 h-36 object-contain rotate-45"
            />
          </div>
        </div>
      </section>

      {/* lets design*/}
      <div
        className="font-spartan relative pt-20 pb-16 mt-24 flex justify-center items-center text-center text-white overflow-hidden"
        style={{
          background:
            "radial-gradient(60.63% 609.29% at 50% 50%, #0F1C80 44.56%, #FF7C02 100%)",
        }}
      >
        <div className="absolute top-[-25px] left-1">
          <img
            src={whyMasharCircle}
            alt="Background Decorative"
            className="w-[100px]"
          />
        </div>

        <div className="relative z-10 p-6 max-w-4xl">
          <h1 className="text-[46px] font-medium mb-2 tracking-wider font-spartan">
            Let’s Design The <br />
            <span className="text-secondary">Transformation</span> You Need
          </h1>

          <div className="my-3 w-80 flex justify-center items-center mx-auto">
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
                strokeWidth="7"
                strokeLinecap="round"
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
                  <stop offset="0.7" stopColor="#EB8F03" />
                  <stop offset="0.71" stopColor="#D9D9D9" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <h2 className="text-[19px] font-poppins mb-16 tracking-wider leading-relaxed">
            Whether you’re equipping leaders, building teams, or reshaping
            culture — we’ll create a path that’s tailored, measurable, and
            aligned with your purpose.
          </h2>

          <button
            className="group flex items-center gap-2 border py-2 px-4 tracking-wide text-lg rounded-xl duration-700 transition-all
                       hover:bg-[linear-gradient(90deg,#0F1C80_70%,#FF7C02_100%)] hover:pr-7 mx-auto"
          >
            BOOK A DISCOVERY CALL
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
}
