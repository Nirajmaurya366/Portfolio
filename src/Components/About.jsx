import styles from "./About.module.css";
import Card from "./Card";
import mern from "../assets/mern.png";
import java from "../assets/java.png";
import dsa from "../assets/dsa.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
const About = () => {
  useGSAP(() => {
    gsap.from(`.${styles.circle}`, {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: `.${styles.circle}`,
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      },
    });
    gsap.from(`.${styles.line}`, {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: `.${styles.line}`,
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      },
    });
    gsap.from(`.${styles.aboutdetails} h1`, {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: `.${styles.aboutdetails} h1`,
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      },
    });
    gsap.from(`.${styles.aboutdetails} ul`, {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: `.${styles.aboutdetails} ul`,
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      },
    });
    gsap.from(`.${styles.rightabout}`, {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: `.${styles.rightabout}`,
        scroller: "body",
        scrub: 2,
        start: "top 60%",
        end: "top 30%",
      },
    });
  });
  return (
    <div id="about" className={styles.about}>
      <div className={styles.leftabout}>
        <div className={styles.circle_line}>
          <div className={styles.circle}></div>
          <div className={styles.line}></div>
          <div className={styles.circle}></div>
          <div className={styles.line}></div>
          <div className={styles.circle}></div>
        </div>
        <div className={styles.aboutdetails}>
          <div className={styles.personalinfo}>
            <h1>Personal info</h1>
            <ul>
              <li>
                <span>NAME</span>:NIRAJ MAURYA
              </li>
              <li>
                <span>AGE</span>:21 YEARS
              </li>
              <li>
                <span>GENDER</span>:MALE
              </li>
              <li>
                <span>LANGUAGE KNOWN</span>:HINDI,ENGLISH
              </li>
            </ul>
          </div>
          <div className={styles.education}>
            <h1>Education</h1>
            <ul>
              <li>
                <span>DEGREE</span>:B-TECH
              </li>
              <li>
                <span>BRANCH</span>:COMPUTER ENGINEERING
              </li>
              <li>
                <span>CGPA</span>:8.5
              </li>
            </ul>
          </div>
          <div className={styles.skills}>
            <h1>Skills</h1>
            <ul>
              <li>MERN STACK WEB DEVELOPER</li>
              <li>DSA</li>
              <li>JAVA</li>
            </ul>
          </div>
        </div>
      </div>
      <div className={styles.rightabout}>
        <Card
          title="MERN STACK WEB DEVELOPER"
          image={mern}
          link={"https://www.geeksforgeeks.org/mern/understand-mern-stack/"}
        />
        <Card
          title="JAVA"
          image={java}
          link={"https://docs.oracle.com/en/java/"}
        />
        <Card
          title="DSA"
          image={dsa}
          link={
            "https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/"
          }
        />
      </div>
    </div>
  );
};
export default About;
