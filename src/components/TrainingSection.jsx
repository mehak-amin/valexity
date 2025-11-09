import teamMashar from "../assets/team-mashar.png";
import assessmentImg from "../assets/group-1000001862.png";
import oursignature from "../assets/our-signature.png";
import ellipse from "../assets/ellipse-22.png";
import ellipse2 from "../assets/ellipse-21.png";
import tick from "../assets/tick.svg";
import { button } from "framer-motion/client";
import ArrowButton from "./Arrowbutton";
import netwotkgif from "../assets/netwotkgif.gif";

// TrainingSection.jsx
const TrainingSection = ({ activeTab }) => {
  // Programs per tab
  const trainingPrograms = [
    {
      title: "Leader as a Coach",
      subtitle: "ICF-accredited | 3-day immersive workshop",
      description:
        "Equips leaders and HR professionals with foundational coaching skills to drive a culture of feedback and growth.",
      points: [
        "For: Team leaders, senior managers, HR professionals",
        "You'll gain: Practical coaching techniques, feedback culture, foundational ICF hours",
      ],
      pdfLink: "#",
      button: "DOWNLOAD PROGRAM PDF",
    },
    {
      title: "Personal Leadership",
      subtitle: "20-hour blended journey + 5 coaching sessions",
      description:
        "Strengthen your inner leadership through values alignment, emotional intelligence, and resilience.",
      points: [
        "For: Managers, rising leaders, professionals at a turning point",
        "You'll gain: Self-awareness, values clarity, and a roadmap for impact",
      ],
      pdfLink: "#",
      button: "DOWNLOAD PROGRAM PDF",
    },
    {
      title: "Present, Speak, Influence",
      subtitle: "5-day communication mastery with immersive tech",
      description:
        "Master high-stakes presentation, negotiation, and executive presence using cutting-edge simulation tools.",
      points: [
        "For: Mid to senior-level professionals, public facing roles",
        "You'll gain: Persuasive communication, confidence, and influence",
      ],
      pdfLink: "#",
      button: "DOWNLOAD PROGRAM PDF",
    },
    {
      title: "Psychological Safety & Ethics",
      subtitle: "Neuroscience-based with S.A.F.E.T.Y.™ model",
      description:
        "Create high-trust environments, reduces cognitive stress, and unlocks happier, more creative team.",
      points: [
        "For: Teams in high-stakes environments, transformation leaders",
        "You'll gain: Personalized safety insights, bias management, trust-building",
      ],
      pdfLink: "#",
      button: "DOWNLOAD PROGRAM PDF",
    },
    {
      title: "Human Works",
      subtitle: "3-day research-backed workshop",
      description:
        "Lead people-first cultures, that prioritize well-being, and employees without sacrificing performance.",
      points: [
        "For: Executives, HR leaders, culture shapers, people specialists",
        "You'll gain: Strategic well navigation, leadership for empathy & growth",
      ],
      pdfLink: "#",
      button: "DOWNLOAD PROGRAM PDF",
    },
    {
      title: "Resilient Emotional Capability",
      subtitle: "3-day workshop + 3 coaching sessions",
      description:
        "Build the mindset and emotional agility to navigate today's challenges with confidence and grace.",
      points: [
        "For: Frontline leaders, teams under stress, customer-facing roles",
        "You'll gain: Resilience strategies, emotional regulation, energy management",
      ],
      pdfLink: "#",
      button: "DOWNLOAD PROGRAM PDF",
    },
  ];

  const coachingPrograms = [
    {
      title: "Executive Leadership Coaching",
      subtitle: "Ready to unlock the leader within?",
      description:
        "One-on-one transformational coaching for leaders to strengthen influence, clarity, and purpose.",
      points: [
        "For: Executives, senior managers, rising stars",
        "You'll gain: Strategic clarity, emotional intelligence, authentic leadership",
      ],
      pdfLink: "#",
      button: "BOOK YOUR EXECUTIVE  COACHING",
    },
    {
      title: "Team Coaching",
      subtitle: "Ready to unlock high-performing team?",
      description:
        "Unify teams around shared, purpose-driven goals and stronger collaboration and performance.",
      points: [
        "For: Functional or cross-functional teams",
        "You'll gain: Alignment, shared purpose, real team accountability",
      ],
      pdfLink: "#",
      button: "BOOK A TEAM  COACHING",
    },
    {
      title: "Group Coaching",
      subtitle: "Ready to grow together?",
      description:
        "Discover peer-powered learning through a collective coaching experience tailored around shared growth goals.",
      points: [
        "For: Personal growth in a shared journey",
        "You'll gain: Insight from others, reflection, enhanced communication",
      ],
      pdfLink: "#",
      button: "JOIN A GROUP SESSION",
    },
  ];

  const mentoringPrograms = [
    {
      title: "Certified Professional Coach Program (CPCP)",
      subtitle: "ICF-accredited • 10-day training + 10-hour supervision",
      description:
        "Advance your coaching with theory, practice, and reflective supervision. Designed to sharpen your coaching competencies, boost confidence, and prepare you for certification.",
      points: [
        "For: Internal coaches, consultants, professionals seeking certification",
        "You'll gain: ICF competencies, advanced tools, certification-ready hours",
      ],
      pdfLink: "#",
      button: "START YOUR COACHING JOURNEY",
    },
    {
      title: "Certified Professional Mentoring Program",
      subtitle:
        "EMCC-accredited | Foundation + Practitioner Levels + Supervision",
      description:
        "Grow as a mentor through reflective dialogue and ethical guidance. Build your mentoring capabilities while gaining internationally recognized credentials.",
      points: [
        "For: Mentors and coaches at any stage of their practice",
        " Mentoring mastery, supervision, international credentials",
      ],
      pdfLink: "#",
      button: " START YOUR ICF COACHING JOURNEY",
    },
  ];

  const assessmentPrograms = [
    {
      title: "GEDI – Global Executive Dynamics Inventory (20 minutes)",
      subtitle:
        "Understand how your executive team engages, leads, and performs.",
      description:
        "This 20-minute, research-based group assessment provides powerful, actionable insights into how senior teams truly function—spanning engagement levels, power dynamics, adaptive behavior, strategic alignment, and bold decision-making.",
      points: [
        "For: Executives, senior leadership teams",
        "You'll gain: Actionable intelligence on influence patterns, adaptability, and team alignment",
      ],
      pdfLink: "#",
    },
    {
      title: "TAWDI – Team & Workplace Dynamics Inventory (10 minutes)",
      subtitle: "Unlock the behavioral blueprint of your teams.",
      description:
        "In just 10 minutes, this assessment uncovers how your people collaborate, communicate, and show up in teams. Combined with a coaching debrief, TAWDI provides deep awareness into what drives, or drains team performance.",
      points: [
        "For: Cross-functional teams at all levels",
        "You'll gain: Personal and group profiles, clarity on team strengths, cohesion, and behavioral dynamics",
      ],
      pdfLink: "#",
    },
  ];

  // Pick programs based on tab
  const programsMap = {
    training: trainingPrograms,
    coaching: coachingPrograms,
    mentoring: mentoringPrograms,
    assessment: assessmentPrograms,
  };

  const programs = programsMap[activeTab] || [];

  // Different top layouts
  const renderTopSection = () => {
    switch (activeTab) {
      case "training":
        return (
          <section className=" px-20 pt-10 pb-20 font-spartan  flex flex-col lg:flex-row items-center justify-between">
            <div className="flex justify-center relative">
              {/* Background Rings (Top Left) */}
              <div className="absolute  top-5  left-0 z-0  pointer-events-none">
                <div
                  className="absolute rounded-full"
                  style={{
                    position: "absolute",
                    width: "138.76px",
                    height: "136.43px",
                    top: "402.49px",
                    left: "859.76px",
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
                    top: "379px",
                    left: "785px",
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
              {/* Container matching image size */}
              <div className="relative rounded-[32px] ">
                {/* Radial Gradient Background */}
                <div
                  className="absolute z-0 bg-[radial-gradient(60.63%_609.29%_at_50%_50%,#EB8F03_45.56%,#FFD166_100%)]"
                  style={{
                    borderRadius: "32px",
                    border: "1px solid #000",
                    // background:
                    //   "radial-gradient(609.29% 60.63% at 50% 50%, #0F1C80 44.56%, #FF7C02 100%)",
                    width: "420px", // slightly larger for translate
                    height: "470px",
                    top: "-50px",
                    left: "50px",
                    transform: " rotate(90deg) ",
                  }}
                ></div>

                {/* Image on top */}
                <div className="relative z-10 w-full h-full">
                  {/* Main Image */}
                  <img
                    src={teamMashar}
                    alt="A team of diverse people giving a high five"
                    className="w-[470px] h-[420px] object-cover rounded-[32px] shadow-xl"
                  />

                  {/* Secondary Image (overlay on right) */}
                  <img
                    src={ellipse2}
                    alt="Assessment illustration"
                    className="absolute top-1/2 right-[-120px] rounded-full transform -translate-y-1/2   object-fill w-[200px] h-[200px] "
                  />
                </div>
              </div>
            </div>

            <div className="lg:w-[480px] pl-14 text-left tracking-wide">
              <h2 className="text-5xl  font-medium tracking-wide ">
                Training <span className="text-[#FF7C02]">Programs</span>{" "}
              </h2>
              <div className="mb-10 w-80">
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
              <p className=" text-[13px] font-poppins mb-8 ">
                Workshops that blend research, culture, and culture, and
                practice to prepare leaders for tomorrow.<br></br> Whether
                you're developing leadership skills or strengthening emotional
                agility, each experience prepares you for tomorrow  demands.
              </p>

              <div className=" group  tracking-widest    ">
                <ArrowButton text="BOOK A DISCOVERY CALL" textSize="16px" />{" "}
              </div>
            </div>
          </section>
        );

      case "coaching":
        return (
          <section className="bg-white px-28 pt-10 pb-20 font-spartan  flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-[450px] text-left tracking-wide relative">
              {/* Background Rings (Top Left) */}
              <div className="absolute  top-5  left-[-80px] z-0  pointer-events-none">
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
                    top: "-153px",
                    left: "328px",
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
              <h2 className="text-5xl  font-medium tracking-wide ">
                Coaching <span className="text-[#FF7C02]">Programs</span>{" "}
              </h2>
              <div className="mb-10 w-80">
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
              <p className=" text-sm font-poppins mb-8 ">
                Culturally attuned coaching to sharpen clarity, purpose, and
                authentic impact. <br></br>Transform how you lead, connect, and
                grow—with coaching programs  that understand your context, your
                challenges, and your potential.
              </p>
              <div className=" group  tracking-widest    ">
                <ArrowButton text="BOOK A DISCOVERY CALL" textSize="16px" />{" "}
              </div>
            </div>
            <div className="flex justify-center relative">
              {/* Container matching image size */}
              <div className="relative rounded-[32px] ">
                {/* Radial Gradient Background */}
                <div
                  className="absolute z-0 bg-[radial-gradient(60.63%_609.29%_at_50%_50%,#EB8F03_45.56%,#FFD166_100%)]"
                  style={{
                    borderRadius: "32px",
                    border: "1px solid #000",
                    // background:
                    //   "radial-gradient(609.29% 60.63% at 50% 50%, #0F1C80 44.56%, #FF7C02 100%)",
                    width: "420px", // slightly larger for translate
                    height: "470px",
                    top: "-50px",
                    left: "50px",
                    transform: " rotate(90deg) ",
                  }}
                ></div>

                {/* Image on top */}
                <div className="relative z-10 w-full h-full">
                  {/* Main Image */}
                  <img
                    src={teamMashar}
                    alt="A team of diverse people giving a high five"
                    className="w-[470px] h-[420px] object-cover rounded-[32px] shadow-xl"
                  />

                  {/* Secondary Image (overlay on right) */}
                  <img
                    src={ellipse}
                    alt="Assessment illustration"
                    className="absolute bottom-[-140px] left-[-70px] rounded-full transform -translate-y-1/2   object-fill w-[200px] h-[200px] "
                  />
                  {/* Background Rings (Top Left) */}
                  <div className="absolute  top-5  left-[-160px] -z-10  pointer-events-none">
                    <div
                      className="absolute rounded-full"
                      style={{
                        position: "absolute",
                        width: "138.76px",
                        height: "136.43px",
                        top: "308.49px",
                        left: "-106.24px",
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
                        top: "294px",
                        left: "-188px",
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
                </div>
              </div>
            </div>
          </section>
        );

      case "mentoring":
        return (
          <section className="bg-white px-12 pt-10 pb-20 font-spartan  flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-[550px] text-left tracking-wide relative">
              {/* Background Rings (Top Left) */}
              <div className="absolute  top-5  left-[-80px] z-0  pointer-events-none">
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
                    top: "-153px",
                    left: "328px",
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
              <h2 className="text-5xl  font-medium tracking-wide ">
                Mentoring & <span className="text-[#FF7C02]">Supervision</span>{" "}
              </h2>
              <div className="mb-6 w-80">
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
              <p className="pr-20 text-sm font-poppins mb-8 ">
                Accredited programs for coaches and mentors pursuing
                certification or mastery.
                <br></br> Shape the future yours and theris with mentoring that
                matters
              </p>
              <div className=" group  tracking-widest    ">
                <ArrowButton text="BOOK A DISCOVERY CALL" textSize="16px" />{" "}
              </div>
            </div>
            <div className="flex justify-center relative">
              {/* Container matching image size */}
              <div className="relative rounded-[32px] ">
                {/* Radial Gradient Background */}
                <div
                  className="absolute z-0 bg-[radial-gradient(60.63%_609.29%_at_50%_50%,#EB8F03_45.56%,#FFD166_100%)]"
                  style={{
                    borderRadius: "32px",
                    border: "1px solid #000",
                    // background:
                    //   "radial-gradient(609.29% 60.63% at 50% 50%, #0F1C80 44.56%, #FF7C02 100%)",
                    width: "420px", // slightly larger for translate
                    height: "470px",
                    top: "-50px",
                    left: "50px",
                    transform: " rotate(90deg) ",
                  }}
                ></div>

                {/* Image on top */}
                <div className="relative z-10 w-full h-full">
                  {/* Main Image */}
                  <img
                    src={oursignature}
                    alt="A team of diverse people giving a high five"
                    className="w-[470px] h-[420px] object-cover rounded-[32px] shadow-xl"
                  />

                  {/* Secondary Image (overlay on right) */}
                  <img
                    src={assessmentImg}
                    alt="Assessment illustration"
                    className="absolute top-1/2 left-[-100px] transform -translate-y-1/2  h-[180px] object-contain "
                  />
                  {/* Background Rings (Top Left) */}
                  <div className="absolute  top-5  left-[-160px] -z-10  pointer-events-none">
                    <div
                      className="absolute rounded-full"
                      style={{
                        position: "absolute",
                        width: "138.76px",
                        height: "136.43px",
                        top: "308.49px",
                        left: "-106.24px",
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
                        top: "294px",
                        left: "-188px",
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
                </div>
              </div>
            </div>
          </section>
        );

      case "assessment":
        return (
          <section className="bg-white pt-10 pb-20 font-spartan px-16 flex flex-col lg:flex-row items-center justify-between">
            <div className="lg:w-[450px] text-left tracking-wide relative">
              <img
                src={netwotkgif}
                className="w-[120px] absolute left-[20%] md:left-[50px] -top-24 opacity-80 "
                alt="lock"
              />
              {/* Background Rings (Top Left) */}
              <div className="absolute  top-5  left-0 z-0  pointer-events-none">
                <div
                  className="absolute rounded-full"
                  style={{
                    position: "absolute",
                    width: "138.76px",
                    height: "136.43px",
                    top: "-117.51px",
                    left: "354.76px",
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
                    top: "-130px",
                    left: "279px",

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
              <h2 className="text-5xl font-medium tracking-wide mt-9 ">
                Assessment <span className="text-[#FF7C02]">Tools</span>{" "}
              </h2>
              <div className="mb-8 w-80 ">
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
              <p className=" text-[13px] font-poppins  mb-8 ">
                Research-backed tools for today’s fast-moving organizations —
                giving you the clarity to take intentional action. We help you
                see the whole picture, uncovering what often goes unseen: team
                dynamics, communication patterns, and leadership blind spots
                that shape culture and performance.<br></br> Reveal what drives
                your people. Rethink how your team's work.
              </p>
              <div className=" group  tracking-widest    ">
                <ArrowButton text="BOOK A DISCOVERY CALL" textSize="16px" />{" "}
              </div>
            </div>
            <div className="flex justify-center relative z-10">
              {/* Container matching image size */}
              <div className="relative rounded-[32px] ">
                {/* Radial Gradient Background */}
                <div
                  className="absolute z-0 bg-[radial-gradient(60.63%_609.29%_at_50%_50%,#EB8F03_45.56%,#FFD166_100%)]"
                  style={{
                    borderRadius: "32px",
                    border: "1px solid #000",
                    // background:
                    //   "radial-gradient(609.29% 60.63% at 50% 50%, #0F1C80 44.56%, #FF7C02 100%)",
                    width: "420px", // slightly larger for translate
                    height: "470px",
                    top: "-50px",
                    left: "50px",
                    transform: " rotate(90deg) ",
                  }}
                ></div>

                {/* Image on top */}
                <div className="relative z-10 w-full h-full">
                  {/* Main Image */}
                  <img
                    src={oursignature}
                    alt="A team of diverse people giving a high five"
                    className="w-[470px] h-[420px]  z-50 object-cover rounded-[32px] shadow-xl"
                  />

                  {/* Secondary Image (overlay on right) */}
                  <img
                    src={assessmentImg}
                    alt="Assessment illustration"
                    className="absolute top-1/2 left-[-100px]   transform -translate-y-1/2  h-[180px] object-contain "
                  />

                  {/* Background Rings (Top Left) */}
                  <div className="absolute  top-5  left-0 -z-10  pointer-events-none">
                    <div
                      className="absolute rounded-full"
                      style={{
                        position: "absolute",
                        width: "138.76px",
                        height: "136.43px",
                        top: "308.49px",
                        left: "-106.24px",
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
                        top: "294px",
                        left: "-188px",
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
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <section className="bg-white pt-24 pb-12 mx-8">
      {/* Top section */}
      {renderTopSection()}

      {/* Bottom cards */}
      <div
        className={`w-full relative   font-poppins grid gap-6 justify-items-center
      ${
        programs.length === 2
          ? "grid-cols-1 md:grid-cols-2 place-items-center"
          : programs.length === 3
          ? "grid-cols-1 md:grid-cols-3"
          : "grid-cols-1 md:grid-cols-3"
      }`}
      >
        {programs.map((program, index) => (
          <div
            key={index}
            className=" h-full bg-white flex flex-col  justify-between rounded-xl px-9 py-16 text-left 
             shadow-[0px_4px_11px_0px_#00000040] 
             hover:border-l-4 border-[#0F1C80] 
             hover:rounded-none 
             hover:bg-[linear-gradient(269.6deg,#FFFFFF_0.35%,rgba(70,86,206,0.3)_99.65%)] 
             hover:shadow-[0px_6px_12px_0px_#00000040] 
             transition-all duration-200"
          >
            <div>
              <h3 className="text-lg font-medium mb-2">{program.title}</h3>
              <p className="text-primary font-medium tracking-wide leading-loose mb-4 group-hover:text-secondary">
                {program.subtitle}
              </p>
              <p className="text-sm mb-4 leading-loose">
                {program.description}
              </p>

              <ul className="mb-4 text-sm leading-loose space-y-2">
                {program.points.map((point, idx) => (
                  <li key={idx} className="flex items-center gap-4 font-medium">
                    <img src={tick} alt="tick" className="w-6 h-6" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Show button only if program.button exists */}
            {program.button && (
              <div className=" group  tracking-widest    ">
                <ArrowButton
                  text={program.button}
                  textSize="13px"
                  fontWeight="500"
                  className=" group-hover:!pr-5 "
                />{" "}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrainingSection;
