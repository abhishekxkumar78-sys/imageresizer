---
title: "Como reduzir uma imagem para 20 KB online sem fazer upload"
slug: "reduzir-tamanho-imagem-para-20-kb"
groupId: "reduce-image-size-to-20-kb"
date: "2026-11-28"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Como reduzir uma imagem para 20 KB online (sem upload)"
metaDescription: "Aprenda a reduzir fotos ou assinaturas para 20 KB direto no navegador. Resultados reais em JPG, WebP e PNG para formulários com limite rígido."
readingTime: "5"
---

Para reduzir uma imagem para 20 KB, abra a nossa ferramenta [Redimensionar imagem](https://www.freeeimageresizer.com/pt/), escolha seu arquivo clicando em Selecionar imagens, selecione JPG em Formato dentro de Saída, digite 20 no campo Target file size (optional), escolha KB e clique em Processar imagem. Como 20 KB é um limite bastante apertado, o redimensionador reduz tanto a qualidade quanto as dimensões em pixels direto no navegador, sem enviar suas fotos para nenhum servidor.

Muitos formulários de inscrição, bolsas de estudo, editais públicos e cadastros online exigem retratos ou assinaturas digitalizadas com teto rigoroso de 20 KB. As câmeras dos celulares atuais geram fotos com vários megabytes, dezenas de vezes maiores do que esse limite. Chegar perto de 20 KB mantendo o rosto ou a assinatura legíveis exige escolher o formato certo e eliminar bordas inúteis antes de comprimir.

## Por que 20 KB exige mais cuidado do que 50 KB ou 100 KB

Um arquivo de 20 KB possui apenas um quinto da capacidade de dados de uma imagem de 100 KB e menos da metade de um arquivo de 50 KB. Cada faixa de parede vazia ao redor de um retrato ou margem em branco em torno de uma assinatura consome bytes preciosos que deveriam preservar os traços principais.

Quando você define uma meta de 20 KB em uma foto grande de câmera, baixar apenas a qualidade JPG quase nunca resolve sozinho. Uma imagem com milhares de pixels de largura carrega informação visual demais para caber em 20 KB (20.480 bytes se o portal contar 1 KB como 1.024 bytes). A ferramenta combina a redução gradual da qualidade JPG com a diminuição proporcional dos pixels até o arquivo final ficar próximo do valor pedido.

Alguns portais também definem um peso mínimo obrigatório, como 10 KB, portanto verifique os dois limites nas instruções do site antes de enviar. Lembre também que fotos já menores do que a meta não podem ser ampliadas para ganhar peso artificialmente.

## O que medimos nos testes reais de 20 KB e 30 KB

Testamos a ferramenta no navegador com uma fotografia JPG de câmera de 4000×3000 pixels e 1.453.802 bytes (cerca de 1,42 MB). As propriedades de arquivo do Windows contam 1 KB como 1.024 bytes e esta ferramenta faz o mesmo em Target file size (optional) ao marcar KB; cada formato teve um resultado bem diferente:

- JPG com meta de 20 KB: 19.152 bytes (18,7 KB) e 1216×912 pixels
- JPG com meta de 30 KB: 31.001 bytes (30,3 KB) e 1753×1314 pixels
- WebP com meta de 20 KB: 20.576 bytes (20,1 KB) e 1267×950 pixels
- PNG com meta de 20 KB: 61.667 bytes (60,2 KB) e 205×153 pixels

Os números mostram por que o formato PNG falha com metas baixas. Os navegadores web não permitem regular a taxa de compressão com perda em PNG, então a ferramenta tenta baixar o peso apenas reduzindo os pixels. Mesmo encolhendo até 205×153 pixels, o arquivo PNG ficou com 61.667 bytes, mais de três vezes acima do limite de 20 KB.

O formato WebP atingiu 20.576 bytes com 1267×950 pixels, preservando um pouco mais de definição nos contornos, porém muitos sistemas de cadastro mais antigos recusam WebP e aceitam somente JPG ou JPEG. Para inscrições online, JPG oferece o equilíbrio mais seguro entre nitidez e aceitação no formulário. Para comparar com faixas maiores, consulte nossos guias de [como reduzir o tamanho de uma imagem para 50 KB](https://www.freeeimageresizer.com/pt/blog/reduzir-tamanho-imagem-para-50-kb) e [como redimensionar uma imagem para 100 KB](https://www.freeeimageresizer.com/pt/blog/como-redimensionar-imagem-para-100-kb).

## Passo a passo prático para conseguir uma imagem nítida em 20 KB

Seguir esta sequência evita perda exagerada de nitidez e erros comuns durante o envio:

1. Recorte as bordas vazias primeiro: Acesse nossa ferramenta [Recortar imagem](https://www.freeeimageresizer.com/pt/crop), clique em Enviar imagem, selecione Livre ou uma proporção de retrato, ajuste a seleção bem perto do rosto ou da assinatura e clique em Baixar recorte. A ferramenta salva um arquivo chamado cropped-image.png em PNG limpo; em nosso teste de 400×400 pixels, o arquivo resultante ficou em 15.402 bytes. Depois abra esse arquivo salvo no redimensionador usando Selecionar imagens para dedicar os bytes apenas ao assunto principal.
2. Defina JPG em Saída: Se a sua imagem for uma captura em PNG ou outra imagem compatível, selecione JPG em Formato dentro de Saída; você também pode convertê-la antes no nosso [Conversor de imagens](https://www.freeeimageresizer.com/pt/convert).
3. Ajuste pixels exatos quando o formulário exigir: Caso o site peça dimensões específicas como 400×400 pixels ou largura fixa de 300 pixels, abra Redimensionar por no bloco de redimensionamento, digite Largura e Altura e mantenha Nunca ampliar marcado.
4. Digite 20 em Target file size (optional): Mantenha KB selecionado e clique em Processar imagem. Em poucos instantes o tamanho calculado aparecerá ao lado da prévia.
5. Confira antes de salvar: Amplie a visualização em zoom total para conferir olhos, letras ou traços da caneta, clique em Baixar e verifique as propriedades do arquivo no computador ou celular.

## O que fazer se um portal rígido recusar o resultado próximo de 20 KB

Mesmo digitando 20 em Target file size (optional), a saída final pode ultrapassar ligeiramente 20 KB (20.480 bytes se o portal contar 1 KB como 1.024 bytes). Em todos os nossos testes com JPG e WebP, os resultados variaram de 12% abaixo até 6,8% acima do alvo digitado, porque o compressor testa degraus discretos de qualidade JPG e escala em pixels em vez de cortar bytes exatos.

Um portal pode contar 1 KB de forma diferente (alguns usam 1.000 bytes), então deixe uma margem de segurança e confira o limite nas instruções do formulário: volte ao campo Target file size (optional), digite 18 ou 19 em vez de 20, mantenha a unidade em KB e clique novamente em Processar imagem. Sempre confira o tamanho exato em bytes nas propriedades do arquivo antes de enviar. Para solucionar outros erros como proporções distorcidas ou recortes que aumentam de peso, veja nosso artigo sobre [problemas de tamanho de foto e assinatura em formulários online](https://www.freeeimageresizer.com/pt/blog/problemas-tamanho-foto-e-assinatura-em-formularios-online).

Caso o formulário também solicite documentos digitalizados em PDF além das fotos, a versão em inglês do nosso [Compressor de imagens](https://www.freeeimageresizer.com/compress) oferece esse mesmo campo de meta para comprimir imagens e páginas de PDF direto no navegador.

## Privacidade dos seus arquivos no navegador

Retratos de inscrição e assinaturas manuscritas são documentos pessoais sensíveis. Todas as etapas de recorte, redimensionamento e compressão rodam exclusivamente na memória local do seu navegador, sem enviar nenhuma imagem para servidores externos. Para conhecer todos os recursos disponíveis no site, leia nosso [guia de boas-vindas](https://www.freeeimageresizer.com/pt/blog/bem-vindos-ao-freeeimageresizer).

## Perguntas frequentes

### Como reduzir uma imagem para 20 KB?

Recorte primeiro as margens extras no editor de recorte, salve o arquivo resultante e abra-o no redimensionador clicando em Selecionar imagens. Em Saída escolha JPG em Formato, ajuste Largura em Redimensionar por se o portal pedir dimensões exatas, digite 20 em Target file size (optional), selecione KB, clique em Processar imagem e salve com Baixar.

### Por que o PNG ficou acima de 61 KB ou o JPG passou um pouco de 20 KB?

Os navegadores não possuem controle de compressão com perda para PNG, portanto nossa foto de teste de 4000×3000 encolheu para 205×153 pixels e ainda pesou 61.667 bytes. As propriedades de arquivo do Windows contam 1 KB como 1.024 bytes e esta ferramenta faz o mesmo, então uma meta de 20 KB significa 20.480 bytes se o portal contar 1 KB como 1.024 bytes; um portal pode contar 1 KB de outro jeito (alguns usam 1.000 bytes), e os degraus discretos em JPG e WebP geram saídas entre 12% abaixo e 6,8% acima do alvo. Deixe uma margem de segurança, confira o aviso do formulário e digite 18 ou 19 no lugar de 20 quando precisar.

### Devo usar JPG, PNG ou WebP para um limite de 20 KB?

Escolha JPG para enviar imagens em formulários. Muitos portais pedem JPG e sistemas de envio antigos podem recusar WebP. Nos nossos testes, o JPG atingiu 19.152 bytes em 1216×912 pixels, o WebP ficou em 20.576 bytes (1267×950) e o PNG terminou em 61.667 bytes.

### Minha foto ou assinatura é enviada para algum servidor?

Não, nenhum arquivo sai do seu aparelho. Todo o processamento ocorre diretamente na aba do seu navegador sem envio para servidores.
