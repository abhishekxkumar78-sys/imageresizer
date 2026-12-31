---
title: "Como diminuir o tamanho de um arquivo de áudio (MP3 e WAV)"
slug: "diminuir-tamanho-arquivo-de-audio"
groupId: "compress-audio-file-smaller"
date: "2026-12-29"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Diminuir tamanho de arquivo de áudio online (MP3 e WAV)"
metaDescription: "Reduza um WAV ou MP3 no navegador escolhendo a taxa de bits. Tamanhos medidos de 32 a 192 kbps, o efeito de mono e por que um MP3 de 128 kbps pode crescer."
readingTime: "4"
---

Uma gravação de áudio grande demais para uma mensagem ou formulário pode ficar bem menor baixando a taxa de bits. A página Comprimir do ImageResizer faz isso no seu navegador, sem enviar o arquivo. Este guia mostra resultados medidos para você escolher a taxa com segurança e explica duas coisas que surpreendem: mono não diminui o arquivo, e comprimir um MP3 pode deixá-lo maior.

## Como diminuir um arquivo de áudio

1. Abra [a página Comprimir](https://www.freeeimageresizer.com/pt/compress).
2. Clique em "Selecionar imagem, áudio ou vídeo" ou arraste o arquivo de áudio para a página. MP3, WAV, OGG, M4A e FLAC são listados, até 50 MB e 10 minutos. Abrir um arquivo depende do seu navegador.
3. Escolha "Taxa de bits do áudio" de 192 kbps até 32 kbps. O padrão é 96 kbps. Ou defina um tamanho de destino.
4. Marque "Mesclar para mono" somente se quiser um arquivo de um canal.
5. Clique em "Baixar áudio comprimido". O resultado é sempre um MP3, com nome como myrecording-compressed.mp3, e um selo mostra a mudança, por exemplo "93% Saved".

Para mudar um WAV para outro formato sem ter o tamanho menor como objetivo, use o conversor, descrito em [como converter áudio para MP3 ou WAV](https://www.freeeimageresizer.com/pt/blog/converter-audio-para-mp3-ou-wav).

## Resultados medidos de um WAV

O arquivo de teste foi um WAV estéreo sintético de 2 minutos, 20,19 MB (21.168.044 bytes), feito com acordes gerados e ruído, não uma gravação real. Neste guia MB significa 1.048.576 bytes.
- 192 kbps: 2,75 MB (2.880.783 bytes), "86% Saved"
- 128 kbps: 1,83 MB (1.920.522 bytes), "91% Saved"
- 96 kbps: 1,37 MB (1.440.720 bytes), "93% Saved"
- 64 kbps: 0,92 MB (960.576 bytes), "95% Saved"
- 32 kbps: 0,46 MB (480.384 bytes), "98% Saved"

Cada execução levou entre cerca de 7 e 18 segundos no nosso computador de teste. No seu vai variar.

Um MP3 feito aqui tem taxa de bits fixa, então um minuto ocupa cerca de 240 kB em 32 kbps, 480 kB em 64 kbps, 720 kB em 96 kbps, 960 kB em 128 kbps e 1.440 kB em 192 kbps (kilobytes de 1.000 bytes). Isso ajuda a planejar. Para um limite de 1.000 kB, uma gravação pode ter cerca de 4 minutos em 32 kbps, 2 minutos em 64 kbps ou pouco mais de 1 minuto em 96 kbps.

## Mono não deixa o arquivo menor

Em 64 kbps, o arquivo estéreo teve 960.576 bytes e o arquivo com "Mesclar para mono" marcado teve 960.261 bytes, uma diferença de apenas 315 bytes. Um MP3 com taxa de bits fixa ocupa o mesmo espaço tendo um canal ou dois. Para diminuir o arquivo, reduza a taxa de bits. Use mono apenas se quiser um único canal e não conte com ele para reduzir o tamanho.

## Um MP3 pode crescer

Comprimimos um MP3 de 128 kbps (1,83 MB, 1.920.984 bytes) de dois jeitos. Em 192 kbps o resultado foi 2,75 MB e o selo mostrou "50% Larger". Em 96 kbps foi 1,37 MB e o selo mostrou "25% Saved". A regra é simples: escolha uma taxa de bits menor do que a do arquivo atual, ou ele cresce. Muitos computadores mostram a taxa de bits nas propriedades do arquivo. Cada nova codificação também perde um pouco de qualidade, então guarde o original.

## Tamanho de destino

Digite um destino e a página escolhe a maior taxa de bits cujo arquivo caiba. Com destino de 1.000 KB (1.024.000 bytes) ela escolheu 64 kbps, gerou 960.576 bytes e mostrou "Tamanho obtido: 938.06 KB (64 kbps)". O próximo passo acima, 80 kbps, ficaria em cerca de 1.200.000 bytes neste arquivo de 2 minutos, acima do destino. Se o destino for menor que um arquivo de 32 kbps, a página usa 32 kbps e avisa que não conseguiu atingir o destino.

## Antes de enviar

Ouça o resultado primeiro, principalmente em 64 kbps ou menos, e confira o limite de tamanho atual do serviço para onde vai enviar, porque limites mudam.
