---
title: "Como converter áudio para MP3 ou WAV online"
slug: "converter-audio-para-mp3-ou-wav"
groupId: "convert-audio-to-mp3-or-wav"
date: "2026-12-29"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Converter áudio para MP3 ou WAV no navegador"
metaDescription: "Converta áudio WAV, OGG, M4A ou FLAC para MP3 ou WAV no navegador. Tamanhos exatos de 32 a 320 kbps e como o tamanho de destino escolhe a taxa de bits."
readingTime: "4"
---

Você pode ter uma gravação em WAV, M4A, OGG ou FLAC e precisar de um MP3 fácil de compartilhar. Ou pode precisar do oposto, um WAV sem compressão para um editor ou formulário. O conversor do ImageResizer faz os dois dentro do navegador, sem enviar o arquivo. Este guia usa tamanhos medidos para ajudar você a escolher o ajuste certo antes de converter.

## Como converter áudio

1. Abra [a página do conversor](https://www.freeeimageresizer.com/pt/convert).
2. Clique em "Selecionar imagem, áudio ou vídeo" ou arraste o arquivo de áudio para a página. Os formatos de áudio listados são MP3, WAV, OGG, M4A e FLAC. O suporte a áudio depende do seu navegador; se um arquivo não carregar, tente MP3 ou WAV. Os arquivos podem ter até 50 MB e 10 minutos.
3. Na lista de formatos escolha "MP3 (.mp3)" ou "WAV (.wav)".
4. Para MP3, escolha uma taxa de bits de "320 kbps" até "32 kbps". São 13 opções: 320, 256, 192, 160, 128, 112, 96, 80, 64, 56, 48, 40 e 32. Ou defina um tamanho de destino.
5. Converta e clique em "Baixar áudio convertido".

## A taxa de bits define o tamanho

O arquivo de teste foi um WAV estéreo sintético de 2 minutos a 44,1 kHz e 16 bits, feito com acordes gerados e um pouco de ruído, não uma música real. Ele tem 20,19 MB (21.168.044 bytes). Neste guia MB significa 1.048.576 bytes. Resultados em MP3:
- 320 kbps: 4,58 MB (4.801.306 bytes), 22,7% do WAV
- 192 kbps: 2,75 MB (2.880.783 bytes), 13,6%
- 128 kbps: 1,83 MB (1.920.522 bytes), 9,1%
- 96 kbps: 1,37 MB (1.440.720 bytes), 6,8%
- 64 kbps: 0,92 MB (960.576 bytes), 4,5%
- 32 kbps: 0,46 MB (480.384 bytes), 2,3%

A página cria arquivos MP3 com taxa de bits fixa, então o tamanho depende da duração do áudio, não de quão complexo é o som. Uma conta simples: taxa de bits em kbps vezes segundos, dividido por 8, dá kilobytes de 1.000 bytes. Para 128 kbps e 120 segundos isso dá 128 x 120 / 8 = 1.920 kB, e o arquivo real teve 1.920.522 bytes, apenas 522 bytes a mais. Todos os seis resultados acima ficaram a menos de 1.306 bytes dessa estimativa. Um minuto ocupa cerca de 240 kB em 32 kbps, 480 kB em 64 kbps, 960 kB em 128 kbps e 2.400 kB em 320 kbps.

## Quando escolher WAV

WAV não tem compressão, então a saída é tão grande quanto a duração do áudio. Nosso teste de 2 minutos deu exatamente 21.168.044 bytes, que são um cabeçalho de 44 bytes mais 120 segundos x 44.100 amostras x 4 bytes. Pela mesma fórmula, 10 minutos nesse formato dariam 105.845.804 bytes, cerca de 101 MB, acima do limite de 50 MB, então um WAV tão longo não pode ser carregado. Escolha WAV quando um editor ou formulário pedir. Converter um MP3 para WAV cria um arquivo maior, mas não recupera qualidade já perdida no MP3.

Para WAV a página não permite tamanho de destino e diz: "Não é possível definir tamanho de destino para WAV porque o formato usa áudio PCM não comprimido de tamanho fixo."

## Tamanho de destino para MP3

Digite um destino e a página escolhe a maior taxa de bits padrão cujo arquivo caiba. Testamos dois valores:
- 1.407 KB (1.440.768 bytes), logo acima do tamanho de 96 kbps. A página escolheu 96 kbps, gerou 1.440.720 bytes e mostrou "Tamanho obtido: 1.37 MB (96 kbps)".
- 234 KB, abaixo do que 32 kbps consegue alcançar. A página usou 32 kbps mesmo assim e mostrou "O tamanho de destino está abaixo da taxa de bits mínima. Usando 32 kbps como o resultado mais próximo possível (tamanho estimado: 469.13 KB)." O arquivo real teve 480.384 bytes.

Então o menor MP3 que esta página consegue gerar tem cerca de 240 kB por minuto. Para uma gravação longa com limite apertado, corte o áudio primeiro em um editor.

## Qual taxa de bits escolher?

Estas são regras práticas comuns, não medições: voz como aulas e recados costuma ficar bem entre 64 e 96 kbps, e música costuma ser mantida entre 128 e 192 kbps. Converta um trecho curto primeiro e ouça antes de converter o arquivo inteiro. Se sua origem já for MP3, converter de novo para uma taxa menor reduz a qualidade mais uma vez, então guarde o original. Se você só quer deixar um arquivo de áudio menor, leia [como diminuir o tamanho de um arquivo de áudio](https://www.freeeimageresizer.com/pt/blog/diminuir-tamanho-arquivo-de-audio).
