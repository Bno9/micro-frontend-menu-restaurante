# Micro Cardápio

Micro frontend Next.js 14.2.15 com Pages Router. Exibe uma lista estática de pratos e emite `pedido:adicionar-item` quando o usuário adiciona um prato. Também aceita a propriedade `onAdicionar`, usada pelo container para atualizar o estado compartilhado.

## Executar individualmente

```bash
npm install
npm run dev
```

Abra <http://localhost:3001>. Para ver os itens refletidos no Pedido, rode também `micro-pedido` e use a aplicação `container` conforme o [README principal](../README.md).
