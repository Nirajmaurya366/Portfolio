import styles from "./Home.module.css";
import man from "../assets/man.png";
import TypingEffect from "typewriter-effect";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Home = () => {
  useGSAP(() => {
    let tl1 = gsap.timeline();
    tl1.from(`.${styles.line1}`, {
      y: 80,
      duration: 1,
      opacity: 0,
    });
    tl1.from(`.${styles.line2}`, {
      y: 80,
      duration: 1,
      opacity: 0,
    });
    tl1.from(`.${styles.line3}`, {
      y: 80,
      duration: 1,
      opacity: 0,
    });
    gsap.from(`.${styles.righthome} img`, {
      x: 200,
      duration: 1,
      opacity: 0,
    });
  });
  return (
    <div id="home" className={styles.home}>
      <div className={styles.lefthome}>
        <div className={styles.homedetails}>
          <div className={styles.line1}>I'M</div>
          <div className={styles.line2}>Niraj Maurya</div>
          <div className={styles.line3}>
            <TypingEffect
              options={{
                strings: ["WEB DEVELOPER", "SOFTWARE DEVELOPER", "EDITOR"],
                autoStart: true,
                loop: true,
                delay: 100,
                deleteSpeed: 50,
              }}
            />
            <button
              type="button"
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              Hire Me!
            </button>
          </div>
        </div>
      </div>
      <div className={styles.righthome}>
        <img src={man} alt="man" />
      </div>
    </div>
  );
};
export default Home;
