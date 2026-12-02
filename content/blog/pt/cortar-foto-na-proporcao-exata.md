---
title: "Como cortar uma foto na proporção exata sem distorcer"
slug: "cortar-foto-na-proporcao-exata"
groupId: "crop-photo-to-exact-aspect-ratio"
date: "2026-12-02"
author: "Equipe ImageResizer"
category: "Guias"
metaTitle: "Cortar foto na proporção exata grátis (no navegador)"
metaDescription: "Use as opções 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 ou 3:4 no recortador online, digite pixels exatos e reduza o tamanho do PNG depois."
readingTime: "4"
---

Para cortar uma foto no formato certo sem esticar o rosto nem entortar a cena, abra o [Recortar imagem](https://www.freeeimageresizer.com/pt/crop), clique em Enviar imagem, escolha uma proporção em PROPORÇÃO (Livre, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 ou 3:4), ajuste LARGURA e ALTURA se quiser e clique em Baixar recorte. Todo o trabalho fica no navegador e gera o arquivo cropped-image.png.

Ao contrário de redimensionar forçando outro formato, o recorte remove apenas as bordas externas mantendo os elementos proporcionais. Como a saída é sempre PNG, cortes em fotos grandes podem ficar pesados até você converter para JPG em seguida.

## Passo a passo para cortar com proporção fixa

1. Acesse [Recortar imagem](https://www.freeeimageresizer.com/pt/crop) e toque em Enviar imagem.
2. Em PROPORÇÃO, selecione Livre, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 ou 3:4.
3. Arraste as alças do quadro ou digite os pixels em LARGURA, ALTURA e POSIÇÃO X e Y dentro de ÁREA DE CORTE.
4. Clique em Baixar recorte para baixar cropped-image.png no seu dispositivo.
5. Se precisar deixar o arquivo mais leve, converta o PNG no [PNG para JPG](https://www.freeeimageresizer.com/pt/png-to-jpg).

## O que medimos nas proporções do recortador

Testamos nossa foto JPG de amostra (4000×3000, 1.453.802 bytes) no Chromium 158 em todas as opções fixas, em um recorte livre e na conversão seguinte para JPG. Os números vêm de um teste com uma imagem em uma versão de navegador e podem variar um pouco em outros aparelhos:

- 1:1: PNG de 3000×3000, 4.713.869 bytes
- 4:3: PNG de 4000×3000, 5.750.961 bytes
- 3:2: PNG de 4000×2667, 5.655.915 bytes
- 16:9: PNG de 4000×2250, 4.573.790 bytes
- 9:16: PNG de 1688×3000, 1.688.641 bytes
- 2:3: PNG de 2000×3000, 2.189.818 bytes
- 3:4: PNG de 2250×3000, 2.873.832 bytes
- Corte Livre personalizado (LARGURA 1200, ALTURA 675): PNG de 1200×675, 88.654 bytes
- Conversão do corte 16:9 (4.573.790 bytes) para JPG no PNG para JPG: caiu para 682.629 bytes mantendo 4000×2250 pixels.

Note o salto de tamanho no corte 16:9 em PNG (4.573.790 bytes frente a 1.453.802 bytes do JPG original), que caiu para 682.629 bytes após converter para JPG com os mesmos 4000×2250 pixels (a compressão JPG tem perdas, então os valores de pixel podem mudar levemente).

## Bom saber sobre cortes em PNG

O recortador salva um PNG, então a etapa de corte em si não adiciona compressão JPG. Se um site pedir limite em KB, confira o aviso do próprio formulário e passe seu cropped-image.png pelo [PNG para JPG](https://www.freeeimageresizer.com/pt/png-to-jpg). Para resolver outros problemas de medidas em cadastros, veja o guia de [problemas de tamanho de foto e assinatura em formulários online](https://www.freeeimageresizer.com/pt/blog/problemas-tamanho-foto-e-assinatura-em-formularios-online).

## Perguntas frequentes

### Quais opções aparecem no menu PROPORÇÃO?

O menu oferece Livre, 1:1, 4:3, 3:2, 16:9, 9:16, 2:3 e 3:4. No modo Livre o usuário define LARGURA e ALTURA sem trava.

### Por que a foto recortada ficou maior que o arquivo JPG inicial?

A ferramenta sempre exporta cropped-image.png em formato PNG. Em nossa amostra 4000×3000, o corte 16:9 gerou 4.573.790 bytes em PNG e baixou para 682.629 bytes após converter em JPG.

### Posso digitar medidas exatas em pixels antes de baixar?

Sim. Nos campos LARGURA, ALTURA, X e Y você digita valores exatos; nosso corte de 1200×675 resultou em um PNG de 88.654 bytes.

### O arquivo vai para a internet quando uso o recortador?

Não. Toda a operação acontece no navegador do usuário e nada sai do celular ou computador.
