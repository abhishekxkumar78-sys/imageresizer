---
title: "Redimensionar imagem para quadrado sem cortar: Ajustar, Cobrir e Esticar"
slug: "redimensionar-imagem-para-quadrado-sem-cortar"
groupId: "resize-image-to-square-without-cropping"
date: "2026-12-10"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Redimensionar imagem para quadrado sem cortar"
metaDescription: "Transforme foto retangular 4:3 em quadrado 1080×1080 sem perder bordas. Veja testes de Ajustar com faixas brancas, Cobrir em 75%, Esticar e Cortar 1:1."
readingTime: "5"
---

Quando você precisa colocar uma foto retangular em um formato quadrado sem cortar texto, assinaturas ou ombros nas laterais, acesse a página inicial [Redimensionar](https://www.freeeimageresizer.com/pt/) do ImageResizer, mude "Redimensionar por" para "Dimensões", preencha "Largura" e "Altura" iguais (como 1080×1080) e mantenha "Modo de ajuste" em "Ajustar (redimensionar sem cortar)". A imagem inteira entra no quadrado e o espaço restante recebe faixas brancas.

Na mesma tela você também pode alternar para "Cobrir (cortar para preencher)" ou "Esticar (ignorar proporção)", ou abrir [Recortar](https://www.freeeimageresizer.com/pt/crop) quando quiser posicionar a área de corte manualmente.

## Como deixar uma foto quadrada sem cortar os lados

1. Entre em [Redimensionar](https://www.freeeimageresizer.com/pt/) e clique em "Selecionar imagens".
2. Troque "Redimensionar por" de "Porcentagem" para "Dimensões".
3. Informe valores iguais em "Largura" e "Altura" (como 1080 e 1080). Se aparecer a opção "Nunca ampliar", leia o rótulo dela antes de alterar.
4. Escolha "Ajustar (redimensionar sem cortar)" em "Modo de ajuste" para preservar 100% do quadro.
5. Selecione "JPEG", "PNG" ou "WebP" em "Formato", mantenha "Qualidade" em 85, clique em "Processar imagem" e depois em "Baixar".

## O que medimos nos três modos e em Cortar 1:1

Testamos a foto JPG 4000×3000 (1.453.802 bytes, proporção 4:3) em 1080×1080 com JPEG "Qualidade" 85, conferimos o corte lateral do modo "Cobrir (cortar para preencher)" com uma imagem de 4 faixas verticais de 1600×1200 (200 px vermelho, 600 px verde, 600 px azul, 200 px amarelo) e testamos 1:1 em [Recortar](https://www.freeeimageresizer.com/pt/crop). Esses números vêm de um teste em um navegador (Chromium) e podem variar levemente com outros arquivos e navegadores:

- "Ajustar (redimensionar sem cortar)" em 1080×1080: gerou 83.461 bytes; canto (0,0), topo (540,5) e base (540,1075) ficaram em branco puro RGB 255, 255, 255, preservando 100% da foto com barras brancas.
- "Cobrir (cortar para preencher)" em 1080×1080: gerou 106.567 bytes sem faixas brancas (canto em RGB 173, 125, 163; topo RGB 236, 130, 222; base RGB 254, 129, 246). Pela geometria (3000 por 4000), mantém 75% da largura e 100% da altura.
- Verificação nas faixas 1600×1200 em Cobrir 1080×1080: o ponto esquerdo (5,540) leu verde RGB 40, 200, 40 e o direito (1075,540) leu azul RGB 40, 41, 220, comprovando o corte das bordas vermelha (12,5%) e amarela (12,5%, total 25% da largura).
- "Esticar (ignorar proporção)" em 1080×1080: gerou 94.148 bytes sem faixas brancas, mantendo 100% do quadro mas achatando os 4000 pixels horizontais contra 3000 verticais.
- [Recortar](https://www.freeeimageresizer.com/pt/crop) em 1:1: exportou PNG (cropped-image.png) de 3000×3000 pixels com 4.713.869 bytes.

## Quando escolher cada modo no seu arquivo

Use "Ajustar (redimensionar sem cortar)" se nada nas pontas puder desaparecer e se faixas brancas no topo e na base não atrapalharem. Prefira "Cobrir (cortar para preencher)" quando o preenchimento total do quadrado importar mais e o elemento principal couber nos 75% centrais da largura.

Evite "Esticar (ignorar proporção)" em retratos e logotipos para não distorcer rostos ou letras. Para enquadrar um objeto fora do centro, use [Recortar](https://www.freeeimageresizer.com/pt/crop) (sabendo que gera PNG maior) e leia [Cortar ou redimensionar: qual usar](https://www.freeeimageresizer.com/pt/blog/cortar-ou-redimensionar-qual-usar). Caso um cadastro proíba bordas brancas, confira o aviso do formulário antes de enviar.

## Perguntas frequentes

### O modo "Ajustar (redimensionar sem cortar)" apaga alguma parte da foto?

Não. Ele mantém 100% da imagem original intacta e preenche somente as folgas acima e abaixo até completar 1080×1080 com branco (RGB 255, 255, 255).

### Quanto de uma foto 4:3 o modo "Cobrir (cortar para preencher)" corta ao virar quadrado?

Ele preserva 100% da altura e 75% da largura central, removendo 12,5% na esquerda e 12,5% na direita.

### Por que o corte 1:1 pesou 4.713.869 bytes enquanto Cobrir 1080×1080 ficou em 106.567 bytes?

Porque a ferramenta Recortar salva a área cheia de 3000×3000 pixels em PNG sem perda, ao passo que Redimensionar reduz para 1080×1080 em JPG.

### As fotos saem do meu computador ou celular durante o ajuste?

Não. Todo o redimensionamento e recorte acontece localmente via Canvas no navegador sem envio ao servidor.
