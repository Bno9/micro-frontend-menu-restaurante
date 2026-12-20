import Head from "next/head";
import Cardapio from "@/components/Cardapio";

export default function Home() {
  return (
    <>
      <Head>
        <title>Cardápio | Micro Cardápio</title>
        <meta name="description" content="Escolha seus itens do cardápio." />
      </Head>
      <main style={{ maxWidth: 720, margin: "48px auto", padding: 24 }}>
        <h1>Cardápio</h1>
        <Cardapio />
      </main>
    </>
  );
}
