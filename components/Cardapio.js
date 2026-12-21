import React from 'react';

const PRATOS = [
  { id: 1, nome: 'X-Burger da Casa', descricao: 'Pão brioche, blend 160g, queijo prato e maionese da casa.' },
  { id: 2, nome: 'Batata Rústica', descricao: 'Porção com alecrim, páprica e molho de ervas.' },
  { id: 3, nome: 'Refrigerante Lata', descricao: '350ml bem gelado (Cola, Guaraná ou Limão).' },
];

export default function Cardapio({ onAdicionar }) {
  function handleAdicionar(prato) {
    // No container, a callback atualiza o pedido; isolado, usamos o evento global.
    if (onAdicionar) {
      onAdicionar(prato);
      return;
    }

    // Envia um evento global para o micro-pedido escutar.
    window.dispatchEvent(
      new CustomEvent('pedido:adicionar-item', { detail: prato })
    );
  }

  return (
    <section>
      <h2>Cardápio</h2>
      <ul>
        {PRATOS.map((prato) => (
          <li key={prato.id}>
            <strong>{prato.nome}</strong> — {prato.descricao}{' '}
            <button type="button" onClick={() => handleAdicionar(prato)}>
              Adicionar ao pedido
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
