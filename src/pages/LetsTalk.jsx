import { useState } from "react";
import whyMashar from "../assets/oursig-hero.png";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram, FaTwitter, FaYoutube, FaFacebook } from "react-icons/fa";
import { MdLocationOn, MdMessage, MdPhone } from "react-icons/md";
import aeroplane from "../assets/aeroplane.gif";
import gif from "../assets/gif2.gif";
import circle from "../assets/ellipseorange.svg";
import CustomSelect from "../components/Select";

export default function LetsTalk() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is coaching, and how can it help me?",
      answer:
        "Coaching is a collaborative partnership that helps you clarify goals, unlock potential, and overcome challenges. It empowers you to take purposeful action, improve performance, and create lasting transformation.",
    },
    {
      question: "What can I expect during a coaching session?",
      answer:
        "During a coaching session, you can expect open dialogue, reflective questions, and actionable insights tailored to your goals. Sessions are focused on creating clarity and identifying practical steps forward.",
    },
    {
      question: "How many sessions will I need?",
      answer:
        "The number of sessions varies depending on your goals. Some clients benefit from a few sessions, while others prefer ongoing coaching for continuous growth.",
    },
    {
      question: "Is coaching right for me?",
      answer:
        "If you're looking for guidance, clarity, and support in achieving your goals, coaching is a great fit. It’s designed to empower you, not give you ready-made solutions.",
    },
  ];

  const cards = [
    {
      title: "Get Tailored Guidance",
      text: "We listen to your needs and recommend solutions that fit your goals.",
    },
    {
      title: "Access Expert Insight",
      text: "Speak directly with our accredited coaches and program designers.",
    },
    {
      title: "Start Your Growth Journey",
      text: "Learn how Mashar can help you create lasting impact.",
    },
  ];

  const TextAnimationCard = ({ card }) => {
    return (
      <div className="px-4 py-20  shadow-[0px_4px_4px_0px_#FF7C0224] border-l-[3px] border-[#FF7C0224]">
        {/* Heading */}
        <motion.h3
          className="text-lg font-semibold text-secondary mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: [0, 1, 1, 0], y: [20, 0, 0, -20] }}
          transition={{
            duration: 8, // slightly longer animation
            times: [0, 0.05, 0.95, 1], // fade in quickly (5%), fully visible until 95%, fade out quickly
            repeat: Infinity,
            repeatDelay: 1,
          }}
        >
          {card.title}
        </motion.h3>

        {/* Paragraph with delay */}
        <motion.p
          className="text-sm leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: [0, 0, 1, 1, 0], y: [20, 20, 0, 0, -20] }}
          transition={{
            duration: 8,
            times: [0, 0.1, 0.15, 0.95, 1], // appears shortly after heading, stays until 95%
            repeat: Infinity,
            repeatDelay: 1,
          }}
        >
          {card.text}
        </motion.p>
      </div>
    );
  };

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
          <h1 className=" md:text-5xl  mb-4 ">Let’s Talk.</h1>
          <div className="flex justify-center items-center space-x-2 text-lg mt-10">
            <span>Home</span>
            <span className="mx-4 text-2xl ">&gt;</span>
            <span>Let’s Talk.</span>
          </div>
        </div>
      </header>

      {/* Contact Section */}
      <section className="mx-auto px-24 py-16  max-w-7xl grid grid-cols-1 md:grid-cols-2  ">
        {/* Left Side - Text & Address */}
        <div className="pr-12 py-12">
          <div className=" relative flex items-center justify-center">
            <div className="absolute  -top-5  -left-28 z-0  pointer-events-none">
              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "140px",
                  height: "140px",
                  top: "-31.51px",
                  left: "92.24px",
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
                  width: "180px",
                  height: "130px",
                  top: " -55px",
                  left: "17px",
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
            <h2 className="text-5xl font-medium font-spartan leading-[60px]">
              Let’s Start the{" "}
              <span className="text-secondary ">Conversation!</span>
            </h2>
            <img src={aeroplane} alt="aeroplane" className="w-32 -mt-10" />
          </div>
          <div className="flex justify-center -mt-3 ">
            <svg
              width="616"
              height="32"
              viewBox="0 0 616 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[300px] md:w-[450px] lg:w-[600px]"
            >
              <path
                d="M228.5 22C282.575 5.35298 333.425 6.66037 387.5 22"
                stroke="url(#paint0_linear_1951_6668)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_1951_6668"
                  x1="306.478"
                  y1="10"
                  x2="306.478"
                  y2="22"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.547977" stopColor="#2B3476" />
                  <stop offset="0.548077" stopColor="#EB8F03" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <p className=" font-poppins text-[14px] leading-7  mt-3">
            We’d love to hear from you. Whether you’re exploring our programs,
            looking for a tailored solution, or simply curious about how Mashar
            can support your growth, our team is here to help.
          </p>
          {/* Address Info */}
          <div className=" relative mt-16 font-poppins text-xs">
            {/* Left side: Address */}
            <div className="space-y-4">
              <div>Address</div>
              <div className="flex items-center space-x-3 text-sm">
                <span
                  className="w-5 h-5 flex items-center justify-center text-white rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 180deg at 50% 50%, #FF7C02 -50.19deg, #0F1C80 36.35deg, #FF7C02 309.81deg, #0F1C80 396.35deg)",
                  }}
                >
                  <MdLocationOn />
                </span>
                <span>Kuwait City, Kuwait</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <span
                  className="w-5 h-5 flex items-center justify-center text-white rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 180deg at 50% 50%, #FF7C02 -50.19deg, #0F1C80 36.35deg, #FF7C02 309.81deg, #0F1C80 396.35deg)",
                  }}
                >
                  <MdPhone />
                </span>
                <span>+965-123-765-09</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <span
                  className="w-5 h-5 flex items-center justify-center text-white rounded-full"
                  style={{
                    background:
                      "conic-gradient(from 180deg at 50% 50%, #FF7C02 -50.19deg, #0F1C80 36.35deg, #FF7C02 309.81deg, #0F1C80 396.35deg)",
                  }}
                >
                  <MdMessage />
                </span>
                <span>info@mashar.org</span>
              </div>
            </div>

            {/* First image - top right */}
            <img src={gif} className="absolute bottom-2 right-[107px] w-11" />

            {/* Second image - bottom right */}
            <img
              src={circle}
              className="absolute bottom-[5px] right-[140px] w-8"
            />
          </div>

          {/* Social Icons */}
          <div className=" relative flex space-x-4 mt-7">
            {[
              { href: "#", icon: <FaInstagram /> },
              { href: "#", icon: <FaTwitter /> },
              { href: "#", icon: <FaYoutube /> },
              { href: "#", icon: <FaFacebook /> },
            ].map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="w-8 h-8 flex items-center justify-center text-white rounded-full"
                style={{
                  background:
                    "conic-gradient(from 180deg at 50% 50%, #FF7C02 -50.19deg, #0F1C80 36.35deg, #FF7C02 309.81deg, #0F1C80 396.35deg)",
                }}
              >
                {item.icon}
              </a>
            ))}

            <div className="absolute top-36 -left-10 z-0  pointer-events-none">
              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "135px",
                  height: "135px",
                  top: "-31.51px",
                  left: "92.24px",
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
                  width: "170px",
                  height: "120px",
                  top: " -55px",
                  left: "17px",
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

        {/* Right Side - Contact Form */}
        <div className="  py-12 font-poppins px-11  border-l border-gray-300">
          <h3 className="text-2xl font-semibold mb-2">Lets Connect</h3>
          <p className="  mb-6">
            Use the form below to send us a message. We’ll get back to you
            within 1–2 business days.
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your name*"
              className="w-full border-b text-lg placeholder:text-black border-gray-300 p-2 focus:outline-none focus:border-primary"
            />
            <input
              type="email"
              placeholder="Enter your email*"
              className="w-full border-b text-lg placeholder:text-black border-gray-300 p-2 focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              placeholder="Phone Number (optional)"
              className="w-full border-b text-lg placeholder:text-black border-gray-300 p-2 focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              placeholder="Organization (optional)"
              className="w-full border-b text-lg placeholder:text-black border-gray-300 p-2 focus:outline-none focus:border-primary"
            />

            {/* <select className="w-full border-b text-lg border-gray-300 p-2 focus:outline-none focus:border-primary">
              <option>How can we help you?</option>
              <option>Coaching</option>
              <option>Training</option>
              <option>Mentoring & Supervision</option>
              <option>Assessments</option>
              <option>Custom Solutions</option>
              <option>General Inquiry</option>
            </select> */}

            <CustomSelect
              placeholder="Select Service"
              options={[
                "Coaching",
                "Training",
                "Mentoring & Supervision",
                "Assessments",
                "Custom Solutions",
                "General Inquiry",
              ]}
              onChange={(value) => console.log("Selected:", value)}
            />

            <textarea
              placeholder="Message"
              rows="3"
              className="w-full border text-lg rounded-lg p-3 focus:outline-none focus:border-primary"
            ></textarea>

            <button
              type="submit"
              className="bg-primary text-sm text-white px-6 py-3 rounded-lg shadow transition border border-secondary"
            >
              SUBMIT & SEND
            </button>
          </form>
        </div>
      </section>

      {/*why Contact  */}
      <section className="mt-4  font-poppins relative">
        <div className="container mx-auto px-36 mb-28">
          <div className="relative ">
            {/* Heading */}
            <h2 className="text-4xl font-spartan font-medium mb-8">
              Why <span className="text-secondary">Contact Us</span>
            </h2>
            <div className="absolute -top-10 right-24 z-0  pointer-events-none ">
              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "140px",
                  height: "140px",
                  top: "-31.51px",
                  left: "92.24px",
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
                  width: "180px",
                  height: "130px",
                  top: " -55px",
                  left: "17px",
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
          </div>

          {/* Cards */}
          <div className="  relative grid grid-cols-1 md:grid-cols-3 gap-3">
            {cards.map((card, index) => (
              <TextAnimationCard key={index} card={card} index={index} />
            ))}
            <div className="absolute bottom-0 -left-40 -z-10  pointer-events-none">
              <div
                className="absolute rounded-full"
                style={{
                  position: "absolute",
                  width: "140px",
                  height: "140px",
                  top: "-31.51px",
                  left: "92.24px",
                  opacity: 0.02,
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
                  width: "180px",
                  height: "130px",
                  top: " -55px",
                  left: "17px",
                  transform: "rotate(-233.73deg)",
                  opacity: 0.02,
                  borderWidth: "11px",
                  borderStyle: "solid",
                  borderColor: "rgb(15, 28, 128)",
                  borderRadius: "100px",
                  boxShadow: "0px 4px 16px 0px rgb(43, 52, 118)",
                }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/*map*/}
      <div className=" mx-16  overflow-hidden   h-full flex ">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3139713.684375775!2d45.69095318639243!3d29.535538978077852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fc5363fbeea51a1%3A0x74726bcd92d8edd2!2sKuwait!5e0!3m2!1sen!2sin!4v1759381268198!5m2!1sen!2sin"
          width="100%"
          height="100%"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0 w-full h-full shadow-lg"
          style={{ minHeight: 450 }}
        />
      </div>

      {/* frequently asked questions*/}
      <section className=" mx-auto px-6 md:px-12 lg:px-[130px]   max-w-7xl py-20  gap-12 items-center">
        {/* Heading */}
        <div className="text-center mb-12 relative">
          {/* Background Rings (Top Left) */}
          <div className="absolute  top-5  left-0 z-0  pointer-events-none">
            <div
              className="absolute rounded-full"
              style={{
                position: "absolute",
                width: "138.76px",
                height: "136.43px",
                top: "-31.51px",
                left: "92.24px",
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
                top: " -55px",
                left: "17px",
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

          <h2 className="text-3xl md:text-[46px] font-medium font-spartan tracking-[0.9px]">
            Frequently{" "}
            <span className="text-primary relative">
              Asked{" "}
              <svg
                className="absolute left-[-10px] bottom-[-32px] w-[calc(100%+43px)] h-[20px] overflow-visible"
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
            </span>{" "}
            <span className="text-secondary">Questions</span>
          </h2>
          <p className="mt-16 font-poppins text-[14px] max-w-lg mx-auto">
            Find answers to common questions about our services and discover how
            we can support your journey to success.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className=" max-w-6xl  space-y-4 relative">
          {/* Background Rings (Top Left) */}
          <div className="absolute  top-5  left-0 z-0  pointer-events-none">
            <div
              className="absolute rounded-full"
              style={{
                position: "absolute",
                width: "138.76px",
                height: "136.43px",
                top: " 150.49px",
                left: "-28.76px",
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
                top: "122px",
                left: "-89px",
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

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="relative rounded-xl overflow-hidden shadow-[0px_4px_4px_0px_#00000012]"
            >
              <button
                aria-expanded={openIndex === index}
                aria-controls={`faq-${index}`}
                onClick={() => toggleFAQ(index)}
                className={`w-full flex justify-between items-center font-poppins p-6 text-left font-medium transition text-[20px] ${
                  openIndex === index
                    ? "bg-primary text-white font-normal"
                    : "bg-[#2B347608] text-primary"
                }`}
              >
                <span>{faq.question}</span>

                <ChevronDown
                  className={`w-5 h-5 transform transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    id={`faq-${index}`}
                    key={`content-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.36, ease: "easeInOut" }}
                    className="overflow-hidden bg-[#2B347608] font-poppins text-[15px] leading-7"
                  >
                    <div className="p-5">{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
