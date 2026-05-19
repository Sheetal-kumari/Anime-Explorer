import Link from "next/link";
import styles from "./AnimeCard.module.css";

export default function AnimeCard({ title, image, score, id }) {
  return (
    // this line means click card -> goes to dynamic route
    <Link href={`/anime/${id}`} className={styles.link}>
      <div className={styles.card}>
        <img src={image} className={styles.image} />
        
        <div className={styles.content}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.rating}>⭐ Rating: {score}</p>
        </div>
      </div>
    </Link>
  );
}