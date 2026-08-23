import styles from "./Contact.module.css";
import contact from "../assets/contact.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
const Contact = () => {
  useGSAP(() => {
    gsap.from(`.${styles.leftcontact} img`, {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: `.${styles.leftcontact} img`,
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      },
    });
    gsap.from("form", {
      x: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "form",
        scroller: "body",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      },
    });
  });
  return (
    <div id="contact" className={styles.contact}>
      <div className={styles.leftcontact}>
        <img src={contact} alt="" />
      </div>
      <div className={styles.rightcontact}>
        <form action="https://formspree.io/f/mqpzynod" method="POST">
          <input name="Username" type="text" placeholder="Name" />
          <input name="Email" type="email" placeholder="Email" />
          <textarea
            name="message"
            id="textarea"
            placeholder="Message me"
          ></textarea>
          <input type="submit" id="btn" value="Submit" className={styles.btn} />
        </form>
      </div>
    </div>
  );
};
export default Contact;
