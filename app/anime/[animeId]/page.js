import styles from "./page.module.css";

export default async function AnimeDetails({ params }) {

  const { animeId } = await params;

  const res = await fetch(
    `https://api.jikan.moe/v4/anime/${animeId}`,
    {
      cache: "no-store",
    }
  );

  const data = await res.json();

  const anime = data.data;

  if (!anime) {
    return (
      <div className={styles.error}>
        <h1>Anime not found 😢</h1>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>

        <div className={styles.imageSection}>
          <img
            src={anime.images.jpg.image_url}
            alt={anime.title}
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <h1 className={styles.title}>
            {anime.title}
          </h1>

          <p className={styles.rating}>
            ⭐ Rating: {anime.score}
          </p>

          <p className={styles.synopsis}>
            {anime.synopsis}
          </p>
        </div>

      </div>
    </div>
  );
}