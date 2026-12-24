---
title: "Compactar imagem: qualidade ou tamanho alvo"
slug: "compressao-imagem-qualidade-vs-tamanho-alvo"
groupId: "compress-image-quality-slider-vs-target-size"
date: "2026-12-17"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Compactar imagem: qualidade ou tamanho alvo"
metaDescription: "Use Qualidade para escolher o nível de codificação e observar o tamanho final; o guia também resume as etapas e as verificações."
readingTime: "4"
---

Use Qualidade para escolher o nível de codificação e observar o tamanho final. Use Tamanho de arquivo alvo (opcional) quando houver um limite; a ferramenta também pode reduzir as dimensões para se aproximar dele.

## Quando isso ajuda

Este fluxo pode ajudar quando um formulário, um anexo de e-mail ou uma pasta compartilhada tem uma regra de formato ou tamanho. Leia primeiro as instruções do serviço que vai receber o arquivo, porque um arquivo aceito em um lugar pode ser recusado em outro. Mantenha o original até abrir o resultado baixado e conferir o conteúdo. A extensão do nome não confirma sozinha o formato real, e o tamanho exibido em unidades arredondadas não é a contagem exata de bytes. Trate a saída como uma nova cópia que ainda precisa ser conferida.

## Etapas

1. Selecionar imagem, áudio ou vídeo.
2. Escolha a imagem ou o PDF que deseja processar.
3. Ajuste o controle de qualidade ou informe um valor em Target File Size (Optional).
4. Baixe o resultado e confira se atende ao que você precisa.
5. Abra a cópia baixada e confira o tipo de arquivo e o resultado antes de enviar.
6. Mantenha o original até o serviço aceitar a cópia que você preparou.

## O que medimos

No nosso teste, a entrada JPEG sintética de 2000x1500 tinha 973.278 B e as dimensões de saída continuaram em 2000x1500. No nosso teste, JPEG nas qualidades 90, 80, 60 e 40 gerou 944.252 B, 404.008 B, 202.944 B e 116.413 B. No nosso teste, o WebP padrão na qualidade 80 gerou 562.174 B, mais que o JPEG na qualidade 80. No nosso teste, JPEG qualidade 80 com alvos de 475 KB, 190 KB e 47 KB gerou 505.652 B (4,0% acima), 193.533 B (0,5% abaixo) e 49.207 B (2,2% acima). O selo compara a economia com a entrada, por isso não confirma que o alvo foi atingido.

## Qual configuração escolher

Comece pela regra de formato e use o controle de tamanho somente se houver um limite. Qualidade e alvo respondem a perguntas diferentes: qualidade escolhe um nível de codificação, enquanto o alvo pede que a ferramenta se aproxime de uma quantidade de bytes. Nenhum deles substitui a conferência do download. Os rótulos arredondados em KB e MB ajudam na leitura rápida, mas os bytes exatos são mais úteis diante de um limite rígido. Se o resultado ficar um pouco acima, compare-o com a regra do serviço antes de decidir.

Um fluxo cuidadoso separa o arquivo original, as configurações e o resultado baixado. Anote o nome do original e mantenha-o disponível. Depois, altere uma opção por vez para perceber qual configuração influenciou a saída. Confira a unidade ao lado do campo numérico, principalmente quando a página oferece KB e MB. Ao terminar, compare a extensão, o tamanho exibido e o arquivo baixado com as regras do formulário. Se algum deles não atender ao que você precisa, não envie essa cópia ainda. Volte ao original e crie outra versão com uma configuração diferente.

## Bom saber

O compressor de imagem aceita um arquivo. O controle Qualidade vai de 5 a 100 e começa em 80; o formato padrão é WebP, com opções JPEG, WebP e PNG. Com alvo, o código busca qualidade primeiro e pode reduzir dimensões. Para PNG, o alvo usa redução das dimensões porque o PNG não usa o ajuste de qualidade com perda. As configurações são processadas automaticamente. O botão de download é Baixar imagem comprimida.

## Perguntas frequentes

### Posso substituir o original por esta saída?

Mantenha o original até abrir a saída e confirmar que ela serve para a sua tarefa.

### O tamanho exibido é igual aos bytes exatos?

O rótulo pode ser arredondado. Confira o arquivo baixado quando houver um limite rígido.

### O que devo conferir antes de enviar o arquivo?

Confira a extensão, o tamanho, a aparência e o conteúdo ou a ordem de que precisa.

### Por que outra imagem ou documento pode gerar outro resultado?

O conteúdo, a transparência e as páginas podem gerar tamanhos codificados diferentes.

Guias relacionados: [guias relacionados 1](https://www.freeeimageresizer.com/pt/blog/como-redimensionar-imagem-para-100-kb), [guias relacionados 2](https://www.freeeimageresizer.com/pt/blog/reduzir-tamanho-imagem-para-50-kb), [guias relacionados 3](https://www.freeeimageresizer.com/pt/blog/reduzir-tamanho-imagem-para-20-kb).
