import { useRef } from "react";
import styles from "./nav.module.css";
import { Link } from "react-scroll";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Nav = () => {
  let menu = useRef();
  let mobile = useRef();
  useGSAP(() => {
    let t1 = gsap.timeline();
    t1.from("nav h1", {
      y: -100,
      duration: 1,
      opacity: 0,
    });
    t1.from("nav ul li", {
      y: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
    });
  });
  return (
    <nav>
      <h1>PORTFOLIO</h1>
      <ul className={styles.desktopmenu}>
        <Link
          to="home"
          activeClass={styles.active}
          smooth={true}
          duration={500}
          spy={true}
        >
          <li>Home</li>
        </Link>
        <Link
          to="about"
          activeClass={styles.active}
          smooth={true}
          duration={500}
          spy={true}
        >
          <li>About</li>
        </Link>
        <Link
          to="projects"
          activeClass={styles.active}
          smooth={true}
          duration={500}
          spy={true}
        >
          <li>Projects</li>
        </Link>
        <Link
          to="contact"
          activeClass={styles.active}
          smooth={true}
          duration={500}
          spy={true}
        >
          <li>Contact</li>
        </Link>
      </ul>
      <div
        className={styles.hamburger}
        ref={menu}
        onClick={() => {
          mobile.current.classList.toggle(styles.activemobile);
          menu.current.classList.toggle(styles.activeham);
        }}
      >
        <div className={styles.ham}></div>
        <div className={styles.ham}></div>
        <div className={styles.ham}></div>
      </div>
      <ul className={styles.mobilemenu} ref={mobile}>
        <Link
          to="home"
          activeClass={styles.active}
          smooth={true}
          duration={500}
          spy={true}
        >
          <li>Home</li>
        </Link>
        <Link
          to="about"
          activeClass={styles.active}
          smooth={true}
          duration={500}
          spy={true}
        >
          <li>About</li>
        </Link>
        <Link
          to="projects"
          activeClass={styles.active}
          smooth={true}
          duration={500}
          spy={true}
        >
          <li>Projects</li>
        </Link>
        <Link
          to="contact"
          activeClass={styles.active}
          smooth={true}
          duration={500}
          spy={true}
        >
          <li>Contact</li>
        </Link>
      </ul>
    </nav>
  );
};
export default Nav;
