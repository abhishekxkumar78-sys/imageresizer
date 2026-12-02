---
title: "Baixou uma imagem em WebP? Como salvar em JPG"
slug: "como-salvar-webp-como-jpg"
groupId: "how-to-save-webp-as-jpg"
date: "2026-12-02"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Salvar imagem WebP como JPG grátis (no navegador)"
metaDescription: "Baixou um arquivo .webp e não abre? Converta WebP para JPG no navegador com testes reais de tamanho, meta de 100 KB e fundo branco."
readingTime: "4"
---

Se você baixou uma imagem da internet no formato .webp e precisa enviar em JPG, abra o [Conversor de WebP para JPG](https://www.freeeimageresizer.com/pt/webp-to-jpg), clique em Selecionar imagem WebP, deixe JPG / JPEG (.jpg) marcado em Converter para e toque em Baixar arquivo convertido. O processo roda no próprio navegador sem enviar nada a servidores.

Muitos sites entregam fotos em WebP porque o formato deixa páginas leves, mas alguns visualizadores de computador, serviços de impressão e formulários de envio não aceitam arquivos .webp. Converter o arquivo original preserva a resolução e evita perdas de nitidez causadas por capturas de tela no celular.

## Passos simples para converter WebP em JPG

1. Acesse a página [WebP para JPG](https://www.freeeimageresizer.com/pt/webp-to-jpg).
2. Clique em Selecionar imagem WebP ou solte o arquivo .webp na área de envio para abrir Ajustes de conversão.
3. Mantenha JPG / JPEG (.jpg) escolhido em Converter para. Caso precise respeitar um teto de KB, preencha o campo de tamanho desejado opcional antes de baixar.
4. Clique em Baixar arquivo convertido para salvar o .jpg direto no seu aparelho ou computador.

## O que medimos em arquivos WebP reais

Testamos três amostras reais no Chromium 158: uma foto WebP de 4000×3000, uma imagem transparente de 240×240 e um WebP animado de 2 quadros. Estes números vêm de um teste com uma imagem de amostra em uma versão de navegador e podem variar levemente em outros dispositivos:

- Foto WebP (4000×3000, 384.326 bytes) para JPG: gerou 908.524 bytes mantendo os 4000×3000 pixels.
- Mesma foto WebP com meta de 100 KB: gerou 99.493 bytes ainda com 4000×3000 pixels.
- WebP transparente (240×240, 434 bytes) em WebP para JPG: salvou com 2.192 bytes e o canto transparente virou branco sólido (RGB 255, 255, 255).
- Mesmo WebP transparente em [WebP para PNG](https://www.freeeimageresizer.com/pt/webp-to-png): salvou com 3.779 bytes preservando transparência total no canto (RGBA 0, 0, 0, 0).
- WebP animado de 2 quadros (120×120, 288 bytes): exportou um único quadro fixo em JPG com 858 bytes e 120×120 pixels.

Como mostram os dados, converter uma foto WebP compacta para JPG padrão geralmente aumenta o peso do arquivo, a menos que você defina um limite em KB na caixa de ajustes.

## O que observar antes de baixar

Como o formato JPG não armazena transparência, o ImageResizer pinta áreas vazadas de branco sólido antes de salvar. Para logotipos e figurinhas com fundo recortado, escolha o [Conversor de WebP para PNG](https://www.freeeimageresizer.com/pt/webp-to-png).

Se você enviar um WebP animado, o JPG resultante guarda somente um quadro estático, pois o formato JPG não suporta movimento. Quer entender quando optar por JPG, PNG ou WebP? Leia nosso guia [JPG vs PNG vs WebP](https://www.freeeimageresizer.com/pt/blog/jpg-vs-png-vs-webp-qual-formato-escolher) e sempre confira o aviso do seu formulário sobre limites de tamanho.

## Perguntas frequentes

### Converter WebP para JPG mantém o fundo transparente?

Não. O formato JPG não aceita canal transparente, então as áreas sem cor viram branco sólido (RGB 255, 255, 255). Use WebP para PNG caso precise manter a transparência.

### Por que o arquivo JPG ficou maior que o WebP original?

O WebP comprime fotos de maneira mais densa; no nosso teste de 4000×3000 o arquivo subiu de 384.326 para 908.524 bytes. Ao digitar 100 KB na meta opcional, ele caiu para 99.493 bytes.

### O que acontece ao converter um WebP animado para JPG?

Arquivos JPG guardam apenas imagens fixas. Na nossa amostra de 2 quadros em 120×120, a saída em JPG virou um único quadro parado de 858 bytes.

### Vocês enviam minhas imagens WebP para algum servidor?

Não. O navegador do usuário processa toda a conversão na memória local via Canvas, sem nenhum envio externo.
