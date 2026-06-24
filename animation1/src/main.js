import "./style.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

gsap.to(".box", {
  x: 800,
  rotation: 360,
  duration: 3,
  scrollTrigger: {
    trigger: ".box",
    start: "top center",
    end: "top 20%",
    scrub: true,
    markers: true,
  },
});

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
// gsap.fromTo(
//   ".box",
//   {
//     x: 0,
//   },
//   {
//     delay: 0.6,
//     x: 250,
//     y: 250,
//     duration: 1,
//   },
// );

/// easing
// gsap.to(".box", {
//   delay: 0.6,
//   x: 800,
//   ease: "back.inOut(1.7)",
//   duration: 1.5,
// });

// gsap.set(".box", {
//   x: -300,
// });

// gsap.to(".box", {
//   delay: 0.6,
//   x: 1900,
//   ease: "power2.inOut",
//   duration: 1.5,
//   repeat: -1,
//   // yoyo: true, //revers animation
// });

////////////////// call backs
// gsap.to(".box", {
//   delay: 0.6,
//   x: 900,
//   ease: "power2.inOut",
//   duration: 1.5,

//   onStart: () => {
//     console.log("animation started");
//   },
// });

///////////////////////// stagger
// stagger is use for the delay between the animation of multiple elements
// it is an object ofgsap which has a property from and each

// gsap.from("h1 span", {
//   yPercent: 100,
//   opacity: 0,
//   duration: 1.4,
//   ease: "expo.out",
//   stagger: {
//     each: 0.08,
//     from: "center",
//   },
// });
