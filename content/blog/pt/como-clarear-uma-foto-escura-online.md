---
title: "Como clarear uma foto escura online: Brilho, Exposição e Gamma"
slug: "como-clarear-uma-foto-escura-online"
groupId: "how-to-brighten-a-dark-photo-online"
date: "2026-12-10"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Clarear foto escura online: Brilho vs Exposição vs Gamma"
metaDescription: "Compare Brilho, Exposição e Gamma em fotos escuras direto no navegador com medições de luminância média, pretos em 0 e estouro em 255."
readingTime: "5"
---

Quando uma foto em ambiente fechado sai escura demais, mexer no controle errado deixa as áreas pretas acinzentadas ou estoura janelas claras em branco sólido. Abra a página [Editar](https://www.freeeimageresizer.com/pt/edit) do ImageResizer, carregue sua imagem, teste "Gamma" em 1,5 ou 2,0 (ou combine "Exposição" +0,5 com "Gamma" 1,4) e baixe o arquivo no navegador sem enviar nada para servidores externos.

Embora "Brilho", "Exposição" e "Gamma" deixem a imagem mais clara, cada ajuste trata sombras e altas luzes de um jeito diferente. Medir esses efeitos em uma amostra escurecida mostra qual controle preserva o contraste.

## Como clarear uma imagem escura na prática

1. Acesse [Editar](https://www.freeeimageresizer.com/pt/edit) e clique em "Selecionar imagem" ou arraste a foto até a área de prévia.
2. Mantenha "Brilho" em 0 se você quer preservar o preto real sem deixar o fundo lavado; comece subindo "Gamma" para 1,5 ou 2,0.
3. Quando a cena inteira estiver escura sem partes claras próximas do branco, aumente um pouco a "Exposição" (como +0,5) junto com "Gamma".
4. Segure o botão "Mantenha pressionado para comparar" para ver a foto sem alterações, ou clique em "Redefinir" para zerar os ajustes.
5. Escolha "JPG", "PNG" ou "WebP" em "Formato de saída" e clique em "Baixar".

## O que medimos na cópia escurecida de 4000×3000

Preparamos uma cópia escurecida da foto de teste (a imagem 4000×3000 multiplicada por brilho 0,35 e salva em JPG qualidade 95, com 838.056 bytes), aplicamos cada controle no [Editar](https://www.freeeimageresizer.com/pt/edit) e salvamos em PNG para medir os pixels exatos. Esses números vêm de um teste em um navegador (Chromium) e podem variar levemente com outros arquivos e navegadores:

- Base (cópia escurecida da foto de teste): luminância média 37,82; 0% de pixels estourados em 255; e 58,308% de pixels escuros em 0.
- "Brilho" +30: PNG 634.663 bytes, luminância média 67,8, 0% em 255 e 0% em 0.
- "Brilho" +60: PNG 634.616 bytes, luminância média 97,8, 0% em 255 e 0% em 0.
- "Exposição" +0,5: PNG 786.124 bytes, luminância média 53,61, 0% em 255 e 46,901% em 0.
- "Exposição" +1,0: PNG 907.504 bytes, luminância média 75,68, 0,64% estourado em 255 e 45,696% em 0.
- "Gamma" 1,5: PNG 842.144 bytes, luminância média 58,87, 0% em 255 e 46,049% em 0.
- "Gamma" 2,0: PNG 1.029.807 bytes, luminância média 74,71, 0% em 255 e 42,325% em 0.
- Combinado ("Exposição" +0,5 e "Gamma" 1,4): PNG 908.619 bytes, luminância média 70,52, 0% em 255 e 46,242% em 0.

Neste teste, "Gamma" levantou os tons médios com menos estouro em 255: "Gamma" 2,0 subiu a luminância média para 74,71 com 0% em 255, contra "Exposição" +1,0 em 75,68 com 0,64% estourado em 255. Na cópia escurecida, havia 58,308% de pixels com algum canal em 0; após "Brilho" +30 caiu para 0%, após "Gamma" 2,0 foi para 42,325% e após "Exposição" +1,0 foi para 45,696%. No nosso teste, "Brilho" foi o controle que removeu os pretos puros.

## Quando escolher Gamma, Exposição ou Brilho

Dê preferência a "Gamma" em retratos escuros onde o fundo já tenha pontos claros. Use "Exposição" moderada (+0,5 manteve 0% em 255 neste teste) se toda a foto ficou subexposta sem áreas claras. A combinação "Exposição" +0,5 com "Gamma" 1,4 entregou 70,52 de luminância média com 0% em 255 neste teste.

Deixe "Brilho" apenas para um pequeno ajuste; lembre que salvar em JPG aplica compressão com perda, e no nosso teste os arquivos JPG, PNG e WebP exportados não continham dados EXIF do original. Se quiser diminuir o arquivo sem perder nitidez ao redimensionar, veja o guia de [redimensionar imagem sem perder qualidade](https://www.freeeimageresizer.com/pt/blog/redimensionar-imagem-sem-perder-qualidade), e confira as regras no aviso do formulário quando for enviar documentos.

## Perguntas frequentes

### Qual controle clareia sombras sem estourar áreas brancas?

Neste teste, "Gamma" 2,0 levou a luminância média de 37,82 para 74,71 com 0% em 255, enquanto "Exposição" +1,0 marcou 75,68 com 0,64% de pixels estourados em 255.

### Por que "Brilho" +30 zerou os pixels pretos de 58,308% para 0%?

O controle "Brilho" soma um valor fixo igual aos pixels da imagem, empurrando o preto puro (0) para cinza escuro (30), o que reduz o contraste da imagem.

### Posso comparar o antes e depois na própria tela antes de salvar?

Sim. Mantenha o botão "Mantenha pressionado para comparar" pressionado para enxergar a foto original e solte para voltar à prévia editada.

### Minhas fotos saem do dispositivo durante a edição?

Não. Toda a prévia e a exportação acontecem localmente no navegador, e no nosso teste os arquivos JPG, PNG e WebP exportados não continham dados EXIF do original.
