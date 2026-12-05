# SKYLRK: referência de linguagem visual escolhida pela Ana

Referência salva a pedido da Ana (04/12/2026) como padrão de **fotografia de produto, cor e grade de feed** para campanhas de moda, calçado, objeto e lifestyle no Instagram.

- Site: [skylrk.com](https://skylrk.com) (loja oficial; hoje vende áudio e acessórios: fones com LED, caixas DOMO, power bank JUICE, cabos, wallpapers)
- Instagram: [instagram.com/skylrk](https://www.instagram.com/skylrk/) (no print salvo, o feed mostra calçados, ensaios de moda e um pop-up em Seul)
- Print do feed: [`img/skylrk-instagram-grid.jpg`](img/skylrk-instagram-grid.jpg)

Uso: estudar **princípios** (luz, cor, grão, ritmo de grade, tipografia). Nunca copiar fotos, layouts, nomes de produtos ou textos da marca.

---

## 1. O que se percebe primeiro

**A cor antes do produto.** Campos de cor desfocados ocupam a peça inteira e o produto flutua sobre eles, quase sempre centralizado e pequeno (40–55% da largura). A marca é reconhecida pela atmosfera, não pelo logotipo, que praticamente não aparece.

## 2. Paleta

| Papel | Cor aproximada | Proporção |
|---|---|---|
| Base fria (turquesa / menta / verde-água) | `#3FBFAE` `#7FD6C2` `#BFE6D6` | ~60–70% |
| Acento quente (laranja-ferrugem / âmbar / vermelho-tijolo) | `#C2461B` `#E07A2E` `#D9A441` | ~15–25%, em faixas horizontais ou manchas |
| Escuros profundos (verde-petróleo / azul-noite / preto quente) | `#0E2F2E` `#0B1B33` `#1A1410` | ~10%, sombras e vinhetas |
| Claros (marfim, off-white, rosa-pó) | `#F1ECE0` `#F2C7CF` | no produto e nas altas luzes |

Contraste complementar **ciano × laranja** (o par clássico de cinema), com cor saturada mas "analógica": pretos levantados, verdes puxados para o ciano, altas luzes levemente amareladas.

## 3. Fotografia e tratamento

- **Fundos**: gradientes de luz colorida muito desfocados, como luz projetada através de gelatinas ou um fundo infinito iluminado com géis; horizonte de cor (faixa laranja embaixo, ciano em cima) que cria um "chão" sem chão.
- **Produto**: luz suave e envolvente, sombra de contato difusa ou produto flutuando; ângulos de catálogo (perfil, vista de cima, 3/4 em queda) mas com atmosfera editorial.
- **Pessoas**: **motion blur** (obturador lento, câmera em movimento), figuras cortadas, rosto raramente nítido. Roupa e calçado contam a história, não o modelo.
- **Textura**: grão de filme visível e uniforme, leve halation (brilho em volta das altas luzes), aberração cromática sutil, vinheta.
- Sensação geral: **filme 35 mm / médio formato com cross-process**, sonho, memória, movimento.

Técnica (Photoshop / Lightroom / After Effects): fundo com manchas de cor + Desfoque Gaussiano/Lente; Curvas com pretos levantados; Calibração com primárias ciano; Grão (tamanho 30–50, rugosidade 50–70); Desfoque de Movimento/Caminho nas figuras; brilho via camada duplicada desfocada em Tela/Clarear.

## 4. Tipografia

- Sans-serif grotesca limpa, **caixa-alta**, peso médio a bold, espaçamento ligeiramente aberto (+2 a +6%).
- **Pequena** em relação à imagem: a foto é o título. Mesmo em peça de evento (pop-up), o título não passa de ~10% da altura.
- Texto branco direto sobre a imagem, sem caixas nem tarjas; alinhamentos opostos (bloco à esquerda + informação alinhada à direita) criam tensão.
- Informação de serviço (datas, horários, endereço) em corpo pequeno, entrelinha justa.

## 5. Grade de feed

- Posts em 3:4 / 4:5; a grade alterna **produto isolado** (respiro, centro) com **dípticos e mosaicos** (2 ou 4 imagens numa peça) de pessoas em movimento.
- A cor costura a grade: cada post tem ciano + um toque de laranja, então o perfil inteiro parece uma única imagem.
- Ritmo: produto → mosaico → produto → evento. Nenhum post lotado de texto.

## 6. Como o agente aplica

1. Comece pelo **campo de cor** (fundo), depois o produto, depois o texto.
2. Um produto por quadro, centralizado, com muito respiro; o texto entra pequeno, em caixa-alta, em branco ou marfim.
3. Em carrosséis, alterne: capa atmosférica → díptico de movimento → produto/detalhe → mosaico → informação de serviço.
4. Em vídeo e motion: obturador lento, *whip pans*, flashes de luz quente, grão animado, letreiros curtos em caixa-alta (skill `motion-design`). Referência cinematográfica afim: a cor de Wong Kar-wai (fotografia de Christopher Doyle), *Lost in Translation* e o look Kodak Portra/Ektachrome cross-process.
5. Em web (21st.dev): fundo vivo de gradiente desfocado com grão animado (shader ou Canvas) e interface mínima por cima.
6. Confira contraste: texto branco sobre menta clara falha; posicione o texto nas zonas escuras (faixa laranja escura, verde-petróleo) ou escureça localmente o fundo.

Consultado em 04/12/2026.
