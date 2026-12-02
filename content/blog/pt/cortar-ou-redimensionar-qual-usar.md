---
title: "Cortar ou redimensionar: qual usar e como funciona cada ajuste"
slug: "cortar-ou-redimensionar-qual-usar"
groupId: "crop-vs-resize-which-to-use"
date: "2026-12-02"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Cortar ou redimensionar foto: Ajustar, Cobrir e Esticar"
metaDescription: "Entenda quando cortar ou redimensionar fotos com medições reais em 1200×900, 1080×1080 (Ajustar, Cobrir, Esticar) e recorte 1:1 em PNG."
readingTime: "5"
---

Cortar remove apenas áreas externas de uma imagem para mudar o enquadramento ou proporção sem deformar, enquanto redimensionar escala toda a foto para novas dimensões em pixels ou menor tamanho de arquivo. No ImageResizer, abra [Recortar imagem](https://www.freeeimageresizer.com/pt/crop) quando quiser mover o quadro manualmente, ou use [Redimensionar imagem](https://www.freeeimageresizer.com/pt/) para definir largura exata em JPG ou escolher entre Ajustar, Cobrir e Esticar.

Escolher o recurso certo evita faixas brancas indesejadas, retratos esticados e arquivos PNG gigantes quando um JPG leve resolveria melhor.

## Como configurar o redimensionamento na tela inicial

1. Abra [Redimensionar imagem](https://www.freeeimageresizer.com/pt/) e clique em Selecionar imagens.
2. Em Redimensionar por, selecione Dimensões e digite Largura e Altura.
3. Em Modo de ajuste, escolha Ajustar (redimensionar sem cortar), Cobrir (cortar para preencher) ou Esticar (ignorar proporção).
4. Confira Cor de fundo, selecione Formato (JPEG, PNG ou WebP) e Qualidade em Saída, mantenha Nunca ampliar marcado, toque em Processar imagem e clique em Baixar.

Se você quiser escolher exatamente qual canto manter no corte, abra [Recortar imagem](https://www.freeeimageresizer.com/pt/crop).

## O que medimos entre corte e redimensionamento

Testamos nossa foto JPG de amostra (4000×3000, 1.453.802 bytes) no Chromium 158 usando Qualidade 85 em JPEG na página inicial e proporção 1:1 no recortador. Estes números vêm de um teste com uma imagem em uma versão de navegador e podem variar levemente em outros aparelhos:

- Largura 1200 com Altura vazia (Ajustar, JPEG, Qualidade 85): gerou 1200×900 com 89.289 bytes.
- Largura 1080 e Altura 1080 em Ajustar (redimensionar sem cortar): gerou 1080×1080 com 83.177 bytes; tanto o canto (5, 5) quanto o topo central (540, 5) registraram RGB 255, 255, 255 devido às faixas brancas superior e inferior.
- Largura 1080 e Altura 1080 em Cobrir (cortar para preencher): gerou 1080×1080 com 106.214 bytes; o canto (5, 5) marcou RGB 176, 128, 166 e o topo central (540, 5) marcou RGB 236, 130, 222, preenchendo toda a área sem bordas brancas.
- Largura 1080 e Altura 1080 em Esticar (ignorar proporção): gerou 1080×1080 com 93.741 bytes; o canto (5, 5) marcou RGB 150, 127, 145 e o topo central (540, 5) marcou RGB 236, 130, 222, comprimindo todo o quadro 4000×3000 dentro de 1080×1080 sem manter suas proporções.
- Recortador 1:1: sempre salva PNG (cropped-image.png) em 3000×3000 pixels com 4.713.869 bytes.

## Quando escolher cada ferramenta

Use Cobrir ou Recortar imagem quando o destino exigir quadrado exato sem faixas brancas, deixe Ajustar quando nenhuma parte da imagem puder ser cortada, e evite Esticar em fotos com rostos ou textos. Como o recortador salva sempre PNG pesado, verifique o aviso do seu formulário caso exista teto em KB e confira também nosso artigo sobre [redimensionar imagem sem perder qualidade](https://www.freeeimageresizer.com/pt/blog/redimensionar-imagem-sem-perder-qualidade).

## Perguntas frequentes

### Por que apareceram faixas brancas em cima e embaixo no formato 1080×1080?

O modo Ajustar (redimensionar sem cortar) reduz a imagem inteira dentro de 1080×1080 sem cortar as pontas e preenche o espaço vazio usando Cor de fundo (branco RGB 255, 255, 255).

### Quando escolher Cobrir em vez de ir ao Recortar imagem?

Cobrir já centraliza o corte e exporta direto em JPG leve (106.214 bytes em 1080×1080 no teste). Use Recortar imagem quando precisar deslocar manualmente o recorte.

### Por que o recorte 1:1 ficou muito mais pesado que redimensionar para 1080×1080?

Porque o recortador mantém os 3000×3000 pixels da área e exporta em PNG (4.713.869 bytes), enquanto o redimensionador reduz os pixels e comprime em JPG (83.177 a 106.214 bytes).

### O processamento envia minhas imagens para algum servidor?

Não. Tanto cortar quanto redimensionar rodam no navegador do usuário sem envio de arquivos.
