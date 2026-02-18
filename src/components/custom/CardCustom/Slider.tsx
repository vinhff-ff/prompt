import React, { useState } from "react";
import type { CSSProperties } from "react";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import type { SliderItem } from "./data";
import CardNormal from "../CardNormal/cardNormal";

interface SliderProps {
  data: SliderItem[];
  activeSlide: number;
}

const Slider: React.FC<SliderProps> = ({ data, activeSlide: initSlide }) => {
  const [activeSlide, setActiveSlide] = useState<number>(initSlide);

  const total = data.length;

  // ===== VÒNG TRÒN =====
  const next = () => {
    setActiveSlide((prev) => (prev + 1) % total);
  };

  const prev = () => {
    setActiveSlide((prev) => (prev - 1 + total) % total);
  };

  // ===== TÍNH KHOẢNG CÁCH VÒNG TRÒN =====
  const getOffset = (index: number) => {
    let diff = index - activeSlide;

    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    return diff;
  };

  // ===== STYLE THEO OFFSET =====
  const getStyles = (index: number): CSSProperties => {
    const offset = getOffset(index);

    switch (offset) {
      case 0:
        return {
          opacity: 1,
          transform: "translateX(0) translateZ(0) rotateY(0deg)",
          zIndex: 10,
        };
      case -1:
        return {
          opacity: 1,
          transform: "translateX(-240px) translateZ(-400px) rotateY(35deg)",
          zIndex: 9,
        };
      case 1:
        return {
          opacity: 1,
          transform: "translateX(240px) translateZ(-400px) rotateY(-35deg)",
          zIndex: 9,
        };
      case -2:
        return {
          opacity: 1,
          transform: "translateX(-480px) translateZ(-500px) rotateY(35deg)",
          zIndex: 8,
        };
      case 2:
        return {
          opacity: 1,
          transform: "translateX(480px) translateZ(-500px) rotateY(-35deg)",
          zIndex: 8,
        };
      default:
        return {
          opacity: 0,
          transform:
            offset < 0
              ? "translateX(-600px) translateZ(-600px) rotateY(35deg)"
              : "translateX(600px) translateZ(-600px) rotateY(-35deg)",
          zIndex: 1,
        };
    }
  };

  return (
    <>
      <div className="slideC">
        {data.map((item, i) => (
          <React.Fragment key={item.id}>
            <div
              className="slide"
              style={{
                background: "#FF616D40",
                boxShadow: "0 5px 20px #FF616D4030",
                ...getStyles(i),
              }}
            >
              <SliderContent {...item} />
            </div>

            <div
              className="reflection"
              style={{
                background: "linear-gradient(to bottom, #FF616D40, transparent)",
                ...getStyles(i),
              }}
            />
          </React.Fragment>
        ))}
      </div>

      <div className="btns">
        <LeftOutlined className="btn" onClick={prev} />
        <RightOutlined className="btn" onClick={next} />
      </div>
    </>
  );
};

export default Slider;

// ================= CONTENT =================

const SliderContent: React.FC<SliderItem> = ({
  id,
  image_url,
  name,
  topic,
  Prompt,
  description,
}) => (
  <div className="sliderContent">
    <CardNormal
      id={id}
      img={image_url}
      name={name}
      description={description}
      topic={topic}
      prompt={Prompt}
      height="371px"
    />
  </div>
);
