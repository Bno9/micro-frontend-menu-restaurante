# Micro frontends de cardápio e pedido

| Aplicação | Responsabilidade | Porta |
| --- | --- | ---: |
| `micro-cardapio` | Lista estática de pratos e ação para adicionar | 3001 |
| `micro-pedido` | Exibe itens e permite ajustar quantidades | 3002 |
| `container` | Carrega os dois micros e conecta a interface | 3000 |

## Requisitos e instalação

Tenha Node.js e npm instalados. Instale as dependências de cada aplicação:

```bash
cd micro-cardapio && npm install
cd ../micro-pedido && npm install
cd ../container && npm install
```

## Executar

Abra três terminais a partir desta pasta:

```bash
cd micro-cardapio && npm run dev
```

```bash
cd micro-pedido && npm run dev
```

```bash
cd container && npm run dev
```

A aplicação principal fica em <http://localhost:3000>. Para conferir cada micro isoladamente, abra <http://localhost:3001> (Cardápio) ou <http://localhost:3002> (Pedido). Para testar o fluxo completo, use o container, que carrega os componentes remotos.

## Validar os projetos

Antes de iniciar a integração, valide cada aplicação no diretório dela:

```bash
cd micro-cardapio
npm run lint
npm run build
```

```bash
cd ../micro-pedido
npm run lint
npm run build
```

```bash
cd ../container
npm run lint
npm run build
```

Para a conferência manual individual, inicie cada projeto com `npm run dev` e abra sua URL: no Cardápio, confira a lista e os botões; no Pedido, confira o estado vazio e a apresentação dos itens quando receber dados. Em seguida, deixe os dois micros rodando, inicie o container e, em <http://localhost:3000>, adicione pratos e confira se aparecem no pedido. O pedido compartilhado é mantido pelo container, então adicionar um prato na página isolada do Cardápio não atualiza a página isolada do Pedido.

## Federation e comunicação

O Cardápio expõe `./Cardapio` e o Pedido expõe `./Pedido` pelo `NextFederationPlugin`. O container consome esses módulos com `React.lazy` e `Suspense`.

Na tela integrada, o container mantém os itens do pedido em estado React. Ele passa `onAdicionar` ao Cardápio e passa a lista e sua atualização ao Pedido. O Cardápio também pode emitir `pedido:adicionar-item` via `window.dispatchEvent`, e o Pedido escuta esse evento quando usado sem estado controlado. Eventos de `window` só alcançam componentes na mesma página e janela; não comunicam abas separadas.

Os remotes devem estar rodando nas portas configuradas antes de abrir o container. Os scripts ativam `NEXT_PRIVATE_LOCAL_WEBPACK`; os três `package.json` fixam `enhanced-resolve` em 5.18.3 para compatibilidade com a configuração utilizada.

## Estrutura

```text
container/       aplicação hospedeira e integração
micro-cardapio/  micro frontend de catálogo
micro-pedido/    micro frontend de pedido
```
