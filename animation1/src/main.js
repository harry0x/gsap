import "./style.css";
import gsap from "gsap";

// gsap.to('.box', {
//   delay:0.6,
//   x: 500,
//   duration:1
// })
// gsap.from('.box', {
//   delay:0.6,
//   x: 500,
//   duration:1
// })
gsap.fromTo(
  ".box",
  {
    x: 0,
  },
  {
    delay: 0.6,
    x: 250,
    y: 250,
    duration: 1,
  },
);
