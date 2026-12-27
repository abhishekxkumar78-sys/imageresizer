---
title: "Como salvar uma página do PDF como JPG ou PNG"
slug: "salvar-uma-pagina-do-pdf-como-jpg-ou-png"
groupId: "save-one-pdf-page-as-jpg-or-png"
date: "2026-12-10"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Salvar uma página de PDF como JPG ou PNG online"
metaDescription: "Extraia só uma página de um PDF como JPG ou PNG direto no navegador, com testes reais em 1190×1683 px, limite de 4096 px e PDF completo."
readingTime: "4"
---

Quando você precisa apenas de uma tabela, comprovante ou gráfico de um PDF longo, tirar print reduz a nitidez e dividir o PDF ainda gera outro documento em PDF em vez de imagem. Abra a ferramenta [Imagem para PDF](https://www.freeeimageresizer.com/pt/image-to-pdf) do ImageResizer, envie o PDF, escolha JPG ou PNG em "Formato de página individual" e clique em "Baixar esta página como imagem" na linha desejada. O processamento ocorre no seu navegador sem enviar arquivos para servidores externos.

Em muitas situações, portais de envio ou apresentações pedem uma foto avulsa enquanto o material está preso em um arquivo com várias páginas. Como cada folha ganha um cartão próprio com prévia e setas de ordem, você pode baixar apenas a página 2 como imagem e ainda clicar em "Converter para PDF e baixar" para gerar o documento inteiro em PDF.

## Passo a passo para salvar uma página do PDF

1. Acesse [Imagem para PDF](https://www.freeeimageresizer.com/pt/image-to-pdf) e clique em "Selecionar imagens" ou solte o arquivo PDF na área indicada.
2. Aguarde a lista numerada de miniaturas aparecer na tela.
3. No controle "Formato de página individual", selecione "JPG" para arquivo menor ou "PNG" para traços e textos bem definidos.
4. No cartão da página que você quer extrair, clique em "Baixar esta página como imagem". O navegador salva só aquela folha como JPG ou PNG.
5. Se depois de organizar as páginas você quiser o documento completo em PDF, clique em "Converter para PDF e baixar".

Se você quiser reduzir o tamanho de um PDF no navegador sem enviá-lo para fora, leia o guia sobre [comprimir PDF online sem enviar o arquivo](https://www.freeeimageresizer.com/pt/blog/comprimir-pdf-online-sem-enviar-arquivo).

## O que medimos em PDFs reais de teste

Montamos um PDF de 3 páginas na própria ferramenta a partir de três imagens de dimensões diferentes (800×500, 500×900 e 1000×1000), carregamos esse PDF de 35.661 bytes de volta em [Imagem para PDF](https://www.freeeimageresizer.com/pt/image-to-pdf) e testamos também uma folha grande de 3000×2000 pt. Esses números vêm de um teste em um navegador (Chromium) e podem variar levemente com outros arquivos e navegadores:

- Dimensões do PDF de 3 páginas: a página 1 ficou com 841,89×595,28 pt, a página 2 com 595,28×841,89 pt e a página 3 com 595,28×841,89 pt.
- Página 2 extraída com "Formato de página individual" em "JPG": gerou 1190×1683 pixels e 16.695 bytes.
- Página 2 extraída com "Formato de página individual" em "PNG": gerou 1190×1683 pixels e 45.749 bytes.
- Clique em "Converter para PDF e baixar" após enviar o PDF de 3 páginas: gerou converted-images.pdf mantendo as 3 páginas com 97.281 bytes.
- Página grande de 3000×2000 pt exportada em PNG: o lado maior respeitou o teto de 4096 pixels, resultando em 4096×2730 pixels e 244.372 bytes.

No nosso teste, a folha de 595,28×841,89 pt foi salva em 1190×1683 pixels (cerca de duas vezes o tamanho em pt). Em páginas cujo lado maior passaria de 4096 pixels na escala 2x, o resultado sai com o lado maior em 4096 pixels, como na folha de 3000×2000 pt que gerou 4096×2730 pixels.

## Escolhendo JPG ou PNG e limites importantes

Use JPG quando a folha tiver fotos digitalizadas e você precisar economizar espaço (16.695 bytes contra 45.749 bytes na página 2). Prefira PNG em páginas com gráficos, planilhas e textos pequenos, porque PNG usa compressão sem perda, ao contrário do JPG que usa compressão com perda e pode criar borrões leves ao redor das letras.

Vale lembrar que uma imagem JPG ou PNG não possui camada de texto selecionável. Não dá para selecionar frases ou pesquisar palavras dentro da foto exportada, então guarde o PDF original caso precise copiar texto depois. Se o seu caso for o caminho inverso, veja o guia para [juntar imagens JPG em um PDF](https://www.freeeimageresizer.com/pt/blog/juntar-imagens-jpg-em-um-pdf). E quando houver regra de tamanho para envio, confira o aviso do formulário antes de mandar o arquivo.

Se você quiser fazer o caminho inverso e juntar fotos em um documento com limite de tamanho, veja o guia de [imagens para PDF com tamanho alvo](https://www.freeeimageresizer.com/pt/blog/converter-imagens-para-pdf-com-tamanho-alvo).

## Perguntas frequentes

### O botão "Baixar esta página como imagem" altera o meu PDF original?

Não. O navegador processa apenas a folha selecionada localmente e salva um arquivo JPG ou PNG separado, mantendo o PDF original intacto no dispositivo.

### Por que uma folha de 3000×2000 pt foi salva com 4096×2730 pixels?

No nosso teste, a folha de 595,28×841,89 pt foi salva com 1190×1683 pixels (perto do dobro da medida em pt). Quando dobrar passaria de 4096 pixels no lado maior, o exportador limita esse lado a 4096 pixels, gerando 4096×2730 pixels na folha de 3000×2000 pt.

### Ainda consigo baixar o PDF inteiro depois de salvar uma página avulsa?

Sim. A extração por linha não remove nenhuma página da fila. Clicar em "Converter para PDF e baixar" gera novamente um único arquivo PDF com as páginas restantes da lista (3 páginas no nosso teste).

### Dá para selecionar ou copiar texto na imagem gerada?

Não. Ao transformar uma página do PDF em JPG ou PNG, o conteúdo vira uma imagem de pixels sem camada de texto.
