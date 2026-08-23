import styles from "./Card.module.css";
const Card = ({ title, image, link }) => {
  return (
    <a className={styles.card} href={link} target="_blank">
      <h1>{title}</h1>
      <div className={styles.hovercard}>
        <img src={image} alt={title} />
      </div>
    </a>
  );
};
export default Card;
