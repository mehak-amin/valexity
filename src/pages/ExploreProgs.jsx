import teamMashar from "../assets/teamMashar.png";
import WhyMashar from "../assets/WhyMashar.png";
const ExplorePrograms = () => {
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
          <h1 className=" md:text-5xl  mb-4 ">
            A Living Framework for Lasting <br></br> Transformation
          </h1>
          <div className="flex justify-center items-center space-x-2 text-lg mt-10">
            <span>Home</span>
            <span className="mx-4 text-2xl ">&gt;</span>
            <span>Our Signature</span>
          </div>
        </div>
      </header>

      {/*signature approach section/*/}
      <section className="bg-white pt-24 pb-20 font-spartan px-4 md:px-20 lg:px-36 flex flex-col lg:flex-row items-center justify-between space-y-10 lg:space-y-0 lg:space-x-12">
        <div>
          <ul>
            <li className="text-sm text-[#FF7C02] font-semibold mb-2">
              OUR SIGNATURE APPROACH
            </li>
            <li className="text-sm text-[#0F1C80] font-semibold mb-2">
              WHY MASHAR?
            </li>
            <li className="text-sm text-[#FF7C02] font-semibold mb-2">
              EXPLORE PROGRAMS
            </li>
            <li className="text-sm text-[#0F1C80] font-semibold mb-2">
              LEADERSHIP HUB
            </li>
          </ul>
        </div>
        <div className="lg:w-[400px] text-left tracking-wide">
          <h2 className="text-5xl  tracking-wider font-medium leading-tight">
            Our {""}
            <span className="text-[#FF7C02]">Signature</span>{" "}
            <span className="text-[#0F1C80]">Approach</span>
          </h2>
          <div className="mb-6 w-80 ml-12 ">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              height="15"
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

          <p className="text-[15px] mb-4 leading-snug">
            The Mashar Method - Where Insight Meets Impact Transformation at
            Mashar is personal, purposeful, and deeply human. We blend global
            standards with cultural intelligence to create learning experiences
            that truly last.
          </p>
          <button
            className="group flex mt-10 items-center gap-2 border py-2 px-4 tracking-wide  rounded-xl duration-700 transition-all bg-primary text-white
                 hover:bg-[linear-gradient(90deg,#0F1C80_70%,#FF7C02_100%)] hover:pr-7 "
          >
            EXPLORE OUR SIGNATURE PROGRAM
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
  );
};

export default ExplorePrograms;
