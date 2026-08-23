import Card from "./Card";
import styles from "./Projects.module.css";
import rockpaperscissor from "../assets/Rock paper Scissor.jpg";
import tictactoe from "../assets/tic tac toe.jpg";
import todolist from "../assets/todo list.png";
import myntra from "../assets/myntra.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
const Projects = () => {
  useGSAP(() => {
    gsap.from(`.${styles.para}`, {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: `.${styles.para}`,
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      },
    });
    gsap.from(`.${styles.slider}`, {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: `.${styles.slider}`,
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      },
    });
  });
  return (
    <div id="projects" className={styles.projects}>
      <h1 className={styles.para}>1+ YEARS EXPERIENCED IN PROJECTS</h1>
      <div className={styles.slider}>
        <Card
          title={"ROCK PAPER SCISSOR"}
          image={rockpaperscissor}
          link={"https://nirajmaurya366.github.io/Rock-Paper-Scissor/"}
        />
        <Card
          title={"TIC TAC TOE"}
          image={tictactoe}
          link={"https://nirajmaurya366.github.io/Tic-Tac-Toe/"}
        />
        <Card
          title={"TO-DO LIST"}
          image={todolist}
          link={"https://nirajmaurya366.github.io/todo-list/"}
        />
        <Card
          title={"Myntra Clone"}
          image={myntra}
          link={"https://github.com/Nirajmaurya366/Myntra-Clone"}
        />
      </div>
    </div>
  );
};
export default Projects;
