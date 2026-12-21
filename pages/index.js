import Head from "next/head";
import Cardapio from "@/components/Cardapio";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Cardápio | Micro Cardápio</title>
        <meta name="description" content="Escolha seus itens do cardápio." />
      </Head>
      <main className={styles.page}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>FEITO NA HORA</p>
          <h1>Cardápio</h1>
          <p>Escolha seus pratos favoritos.</p>
        </header>
        <Cardapio />
      </main>
    </>
  );
}
