// ArrowButton.jsx
import React from "react";

const ArrowButton = ({
  text,
  textSize = "15px",
  fontWeight = "400",
  className = "",
  arrowColor = "white",
  hoverBgClass = "group-hover:bg-[linear-gradient(90deg,#0F1C80_70%,#FF7C02_100%)]",
}) => {
  return (
    <button
      className={` ${className} group relative px-4 py-3 rounded-lg text-white font-medium flex items-center gap-2 
                  bg-[#0F1C80] transition-all duration-500 
                   ${hoverBgClass} 
                  group-hover:pr-10 `}
    >
      <span
        className="font-normal font-spartan"
        style={{ fontSize: textSize, fontWeight: fontWeight }}
      >
        {text}
      </span>

      {/* Arrow */}
      <span className="inline-block -mt-[2px]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 10 14" // adjusted viewBox
          className="h-3 w-auto block overflow-visible"
          aria-hidden="true"
        >
          {/* Shaft */}
          <rect
            x="0"
            y="6"
            height="2"
            fill={arrowColor}
            className="w-[13px] group-hover:w-[25px] transition-all duration-300 ease-out"
          />

          {/* Arrowhead */}
          <g className="transform transition-transform duration-300 ease-out group-hover:translate-x-[13px]">
            <g transform="translate(13,0)">
              <path
                d="M0 7 L -6 1 M0 7 L -6 13"
                stroke={arrowColor}
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </g>
        </svg>
      </span>
    </button>
  );
};

export default ArrowButton;
