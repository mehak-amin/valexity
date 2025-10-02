import WhyMashar from "../assets/whyMashar.png";
import article from "../assets/stash_article-solid.svg";
import video from "../assets/video.svg";
import books from "../assets/books.png";
import dot from "../assets/dot-point.gif";

const cardData = [
  {
    title: "Articles",
    description:
      "Stay ahead with insightful reads on leadership, team dynamics, and personal growth. Our articles bring you practical strategies and fresh perspectives to navigate the challenges of today — and tomorrow.",
    button: "READ THE LATEST INSIGHTS",
    icon: article,
  },
  {
    title: "Videos",
    description:
      "Watch thought-provoking talks, training highlights, and expert tips from Mashar's coaches and partners. Learn anywhere, anytime, and turn insight into action for lasting leadership growth, influence, and meaningful change.",
    button: "WATCH & LEARN",
    icon: video,
  },
  {
    title: "Books",
    description:
      "Discover a curated selection of books that inspire purposeful leadership, deepen emotional intelligence, and strengthen cultural awareness. Each title is chosen to help you grow as a leader and create meaningful impact.",
    button: "EXPLORE OUR LIBRARY",
    icon: books,
  },
  {
    title: "Events",
    description:
      "Join inspiring workshops, masterclasses, and thought-leadership conversations with Mashar's coaches and global partners. Connect with peers and experience real time transformation sparking growth and impact.",
    button: "SEE UPCOMING EVENTS",
    icon: video,
  },
];

const LeadershipHub = () => {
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
          <h1 className="md:text-5xl mb-4">Leadership Hub</h1>
          <div className="flex justify-center items-center space-x-2 text-lg mt-10">
            <span>Home</span>
            <span className="mx-4 text-2xl">&gt;</span>
            <span>Leadership Hub </span>
          </div>
        </div>
      </header>

      {/* Knowledge Hub */}
      <div className="py-24">
        <div className="container mx-auto max-w-4xl">
          {/* Heading */}
          <div className="text-center mb-12 relative">
            <h2 className="text-5xl font-medium">
              Knowledge Hub{" "}
              <span className="text-[#FF7C02]">Learn. Grow. Lead.</span>
            </h2>
            {/* Background Rings (Top Left) */}
            <div className="absolute  -top-5  -left-36 z-0  pointer-events-none">
              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "138.76px",
                  height: "136.43px",
                  top: "37.49px",
                  left: "31.24px",
                  opacity: 0.04,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "rgb(15, 28, 128)",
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
                  top: "16px",
                  left: "-36px",
                  transform: "rotate(-233.73deg)",
                  opacity: 0.04,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "rgb(15, 28, 128)",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>
            </div>

            <div className="my-3 w-80 mx-auto">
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
            <p className="px-24 tracking-wide">
              A curated space for leaders, coaches, and teams to explore trusted
              resources that inspire growth, deepen insight, and expand
              capability.
            </p>
            <div className="left-[910px] top-10 w-max absolute opacity-35">
              <img src={dot} className="w-24" />
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 relative font-poppins md:grid-cols-2 gap-7">
            {/* Background Rings (Top Left) */}
            <div className="absolute  bottom-64  -left-36 z-0  pointer-events-none">
              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "120.76px",
                  height: "122.43px",
                  top: "37.49px",
                  left: "31.24px",
                  opacity: 0.04,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "rgb(15, 28, 128)",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>

              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "160.73px",
                  height: "116.57px",
                  top: "16px",
                  left: "-36px",
                  transform: "rotate(-233.73deg)",
                  opacity: 0.04,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "rgb(15, 28, 128)",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>
            </div>
            {/* Background Rings (Top Left) */}
            <div className="absolute  top-96 right-1 z-0  pointer-events-none">
              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "120.76px",
                  height: "122.43px",
                  top: "37.49px",
                  left: "31.24px",
                  opacity: 0.04,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "rgb(15, 28, 128)",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>

              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "160.73px",
                  height: "116.57px",
                  top: "16px",
                  left: "-36px",
                  transform: "rotate(-233.73deg)",
                  opacity: 0.04,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "rgb(15, 28, 128)",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>
            </div>
            {cardData.map((card, index) => (
              <div
                key={index}
                className="group bg-[#F4F5F8] px-5 py-10 rounded-lg shadow-[0px_4px_20.2px_0px_#0000001A] border border-[#2B347626] flex flex-col items-center text-center hover:bg-white duration-300 hover:border-l-[3px] hover:border-l-secondary"
              >
                <div className="w-32 h-32 mb-6 bg-[#A6A7A73D] rounded-full flex items-center justify-center transition-colors">
                  <img src={card.icon} alt={card.title} className="w-14 h-14" />
                </div>
                <h3 className="text-xl text-primary font-medium mb-6">
                  {card.title}
                </h3>
                <p className="tracking-wide mb-6 text-[13px] leading-loose">
                  {card.description}
                </p>

                {/* mt-auto pushes the button to the bottom */}
                <button className="bg-primary text-white px-6 py-3 rounded-md text-sm tracking-wide font-medium mt-auto">
                  {card.button}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadershipHub;
