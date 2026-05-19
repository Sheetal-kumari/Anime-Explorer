"use client";

import { useEffect, useState } from "react";
import AnimeCard from "@/Components/AnimeCard";
import styles from "./page.module.css";

export default function Home() {
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchApi = async () => {
    let url = "";

    if (search) {
      url = `https://api.jikan.moe/v4/anime?q=${search}`;
    } else {
      url = "https://api.jikan.moe/v4/top/anime";
    }

    const res = await fetch(url);
    const data = await res.json();

    console.log(data);

    setAnime(data.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchApi();
  }, []);

  if (loading) {
    return <h1 className={styles.loading}>Loading....</h1>;
  }

  return (
    <main className={styles.container}>
      <div className={styles.overlay}></div>

      <div className={styles.hero}>
        <h1 className={styles.heading}>Anime Explorer</h1>

        <p className={styles.subtext}>
          Discover trending and popular anime with a modern anime-style experience.
        </p>

        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search anime..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.input}
          />

          <button onClick={fetchApi} className={styles.button}>
            Search
          </button>
        </div>
      </div>

      <section className={styles.grid}>
        {anime.map((item) => (
          <AnimeCard
            key={item.mal_id}
            id={item.mal_id}
            title={item.title}
            image={item.images.jpg.image_url}
            score={item.score}
          />
        ))}
      </section>
    </main>
  );
}