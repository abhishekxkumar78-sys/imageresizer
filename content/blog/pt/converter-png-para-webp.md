---
title: "Como converter PNG para WebP"
slug: "converter-png-para-webp"
groupId: "convert-png-to-webp"
date: "2026-12-17"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Como converter PNG para WebP"
metaDescription: "WebP pode ser útil quando um site aceita esse formato e você quer exportar a imagem em outro formato; o guia resume as etapas."
readingTime: "4"
---

WebP pode ser útil quando um site aceita esse formato e você quer exportar a imagem em outro formato. Converta o PNG em Converter, confira o resultado e mantenha o PNG original para preservar o arquivo de origem.

## Quando isso ajuda

Este fluxo pode ajudar quando um formulário, um anexo de e-mail ou uma pasta compartilhada tem uma regra de formato ou tamanho. Leia primeiro as instruções do serviço que vai receber o arquivo, porque um arquivo aceito em um lugar pode ser recusado em outro. Mantenha o original até abrir o resultado baixado e conferir o conteúdo. A extensão do nome não confirma sozinha o formato real, e o tamanho exibido em unidades arredondadas não é a contagem exata de bytes. Trate a saída como uma nova cópia que ainda precisa ser conferida.

## Etapas

1. Selecionar imagem, áudio ou vídeo.
2. Escolha a imagem ou o PDF que deseja processar.
3. Escolha WebP em Converter para e, se quiser, informe um valor em Target File Size (Optional).
4. Baixe o resultado e confira se atende ao que você precisa.
5. Abra a cópia baixada e confira o tipo de arquivo e o resultado antes de enviar.
6. Mantenha o original até o serviço aceitar a cópia que você preparou.

## O que medimos

Os resultados usam imagens de teste sintéticas de 800x600. No nosso teste, opaque.png gerou um WebP de 14.412 B sem alvo. No nosso teste, o alvo de 299 KB levou a 23.512 B, mais que o resultado sem alvo; os alvos de 7 KB e 3 KB geraram 7.174 B e 3.100 B. No nosso teste, transparent.png gerou 11.920 B sem alvo e manteve transparentes os cantos e o furo; o alvo de 5 KB reduziu as dimensões para 485x364 e gerou 5.126 B. No nosso teste, screenshot.png gerou 9.434 B sem alvo; com 17 KB, 4 KB e 2 KB, gerou 11.546 B, 4.064 B e 2.068 B. No nosso teste, photo-noise.png gerou 393.300 B em WebP e 366.443 B em JPG sem alvo. O alvo WebP de 96 KB gerou 112.610 B, 14,6% acima. Mantenha o PNG original.

## Qual configuração escolher

Comece pela regra de formato e use o controle de tamanho somente se houver um limite. Qualidade e alvo respondem a perguntas diferentes: qualidade escolhe um nível de codificação, enquanto o alvo pede que a ferramenta se aproxime de uma quantidade de bytes. Nenhum deles substitui a conferência do download. Os rótulos arredondados em KB e MB ajudam na leitura rápida, mas os bytes exatos são mais úteis diante de um limite rígido. Se o resultado ficar um pouco acima, compare-o com a regra do serviço antes de decidir.

Um fluxo cuidadoso separa o arquivo original, as configurações e o resultado baixado. Anote o nome do original e mantenha-o disponível. Depois, altere uma opção por vez para perceber qual configuração influenciou a saída. Confira a unidade ao lado do campo numérico, principalmente quando a página oferece KB e MB. Ao terminar, compare a extensão, o tamanho exibido e o arquivo baixado com as regras do formulário. Se algum deles não atender ao que você precisa, não envie essa cópia ainda. Volte ao original e crie outra versão com uma configuração diferente.

## Bom saber

Converter processa um arquivo por vez e processa novamente após o carregamento e quando o formato ou alvo muda. Sem alvo, JPG e WebP usam qualidade 0,92. Com alvo, o código procura uma qualidade e pode reduzir as dimensões quando o candidato continua acima. Ele devolve o candidato mais próximo mesmo se o alvo não for atingido. JPG preenche áreas transparentes de branco; PNG e WebP preservam transparência no comportamento medido. O código pede ao navegador para codificar WebP, mas não verifica o MIME retornado. O nome base é mantido e a extensão muda.

## Perguntas frequentes

### Posso substituir o original por esta saída?

Mantenha o original até abrir a saída e confirmar que ela serve para a sua tarefa.

### O tamanho exibido é igual aos bytes exatos?

O rótulo pode ser arredondado. Confira o arquivo baixado quando houver um limite rígido.

### O que devo conferir antes de enviar o arquivo?

Confira a extensão, o tamanho, a aparência e o conteúdo ou a ordem de que precisa.

### Por que outra imagem ou documento pode gerar outro resultado?

O conteúdo, a transparência e as páginas podem gerar tamanhos codificados diferentes.

Guias relacionados: [guias relacionados 1](https://www.freeeimageresizer.com/pt/blog/converter-png-para-jpg), [guias relacionados 2](https://www.freeeimageresizer.com/pt/blog/jpg-vs-png-vs-webp-qual-formato-escolher), [guias relacionados 3](https://www.freeeimageresizer.com/pt/blog/reduzir-tamanho-imagem-para-50-kb).
