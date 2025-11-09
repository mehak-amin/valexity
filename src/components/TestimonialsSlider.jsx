// import React from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import "./slider.css";

// const testimonials = [
//   {
//     id: 1,
//     text: " 1.  Mashar’s coaching helped me reconnect with my purpose and lead my team with clarity and confidence. Their understanding of our culture made all the difference.",
//     author: "HR Director, Regional Telecom Provider",
//   },
//   {
//     id: 2,
//     text: " 2. As our industry evolves rapidly, Mashar’s leadership development program gave our managers the clarity, resilience, and cultural agility they need to lead with confidence. It was practical, insightful, and deeply relevant to our challenges.",
//     author: " Head of Risk, Leading Bank in Kuwait",
//   },
//   {
//     id: 3,
//     text: " 3. Mashar’s coaching helped me sharpen my decision-making and align my leadership style with our organizational culture.”",
//     author: "HR Director, Regional Telecom Provider",
//   },
// ];

// const TestimonialCarousel = () => {
//   const settings = {
//     infinite: true,
//     centerMode: true,
//     centerPadding: "25%",
//     slidesToShow: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     speed: 600,
//     arrows: false,
//     pauseOnHover: false,
//     focusOnSelect: true,
//   };

//   return (
//     <div className="testimonial-slider w-full  mx-auto">
//       <Slider {...settings}>
//         {testimonials.map((item) => (
//           <div key={item.id} className="px-4">
//             <div className="testimonial-card  rounded-2xl text-center px-10   flex flex-col items-center justify-center">
//               {/* Quotation Icon */}
//               <div className=" mb-12">
//                 {" "}
//                 <img src="src\assets\inverted-coma.svg" className="w-12" />{" "}
//               </div>

//               {/* Testimonial Text */}
//               <p className="mb-6 text-white  leading-relaxed max-w-md font-normal font-poppins text-[12px] tracking-[0.9px] ">
//                 {item.text}
//               </p>

//               {/* Author */}
//               <h4 className="font-normal font-poppins text-[12px] text-white tracking-[0.9px] mt-7">
//                 {item.author}
//               </h4>

//               {/* Avatar (optional) */}
//               <div className="mt-4 w-12 h-12 rounded-full overflow-hidden">
//                 <img
//                   src={`https://i.pravatar.cc/150?u=${item.id}`}
//                   alt={item.author}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// };

// export default TestimonialCarousel;

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./slider.css";
import invertedComa from "../assets/inverted-coma.svg";

const testimonials = [
  {
    id: 1,
    text: "1. Mashar’s coaching helped me reconnect with my purpose and lead my team with clarity and confidence. Their understanding of our culture made all the difference.",
    author: "HR Director, Regional Telecom Provider",
  },
  {
    id: 2,
    text: "2. As our industry evolves rapidly, Mashar’s leadership development program gave our managers the clarity, resilience, and cultural agility they need to lead with confidence. It was practical, insightful, and deeply relevant to our challenges.",
    author: "Head of Risk, Leading Bank in Kuwait",
  },
  {
    id: 3,
    text: "3. Mashar’s coaching helped me sharpen my decision-making and align my leadership style with our organizational culture.",
    author: "HR Director, Regional Telecom Provider",
  },
];

const TestimonialCarousel = () => {
  const settings = {
    infinite: true,
    centerMode: true,
    centerPadding: "25%",
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 600,
    arrows: false,
    pauseOnHover: false,
    focusOnSelect: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          centerPadding: "18%",
        },
      },
      {
        breakpoint: 1024,
        settings: {
          centerPadding: "12%",
        },
      },
      {
        breakpoint: 768,
        settings: {
          centerMode: false,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          centerMode: false,
          centerPadding: "0px",
        },
      },
    ],
  };

  return (
    <div className="testimonial-slider w-full mx-auto px-2 sm:px-4 md:px-0">
      <Slider {...settings}>
        {testimonials.map((item) => (
          <div key={item.id} className="px-2 sm:px-4">
            <div className="testimonial-card rounded-2xl text-center px-4 sm:px-6 md:px-10 flex flex-col items-center justify-center">
              {/* Quotation Icon */}
              <div className="mb-4 sm:mb-6 md:mb-10">
                <img
                  src="src/assets/inverted-coma.svg"
                  alt="quote"
                  className="w-6 sm:w-8 md:w-12"
                />
              </div>

              {/* Testimonial Text */}
              <p className="mb-3 sm:mb-5 md:mb-6 text-white leading-relaxed max-w-[90%] sm:max-w-md font-normal font-poppins text-[10px] xs:text-[11px] sm:text-[12px] md:text-[13px] tracking-[0.5px] sm:tracking-[0.9px]">
                {item.text}
              </p>

              {/* Author */}
              <h4 className="font-normal font-poppins text-[10px] xs:text-[11px] sm:text-[12px] md:text-[13px] text-white tracking-[0.5px] sm:tracking-[0.9px] mt-3 sm:mt-5 md:mt-7">
                {item.author}
              </h4>

              {/* Avatar */}
              <div className="mt-3 sm:mt-4 w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden">
                <img
                  src={`https://i.pravatar.cc/150?u=${item.id}`}
                  alt={item.author}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TestimonialCarousel;
