# Princípios de direção de arte

Valores concretos que o agente usa como ponto de partida. Ajuste ao projeto; quando houver manual de marca, ele prevalece.

## 1. Hierarquia

- **Um** ponto focal por peça (ou por tela/slide). Se tudo é destaque, nada é.
- Três níveis bastam na maioria das peças: título → apoio → detalhe (CTA, @, data).
- Ferramentas, em ordem de força: **escala > contraste de cor/valor > peso > posição > cor de matiz**.
- Teste do apertar de olhos: com a imagem borrada, a ordem de leitura deve continuar a mesma.

## 2. Grade e margens

| Formato | Grade sugerida | Margem segura |
|---|---|---|
| Post/carrossel 1080×1350 | 6 colunas, calha 24 px | 80–96 px |
| Post 1080×1080 | 6 colunas, calha 24 px | 80 px |
| Story/Reel 1080×1920 | 4 colunas | 120 px laterais, 250 px topo e base (interface do app) |
| Slide 1920×1080 | 12 colunas, calha 24 px | 96–120 px |
| Web desktop | 12 colunas, contêiner 1200–1440 px | 24–32 px laterais no mobile |
| A4 impresso | 6–12 colunas | 12–15 mm + 3 mm de sangria |

- Use um **sistema de espaçamento** em múltiplos de 8 (4, 8, 16, 24, 32, 48, 64, 96, 128).
- Alinhe tudo a poucos eixos. Cada eixo extra é ruído.
- Respiro é elemento de composição, não sobra.

## 3. Tipografia

- No máximo **2 famílias** (uma de display, uma de texto) ou **1 família** com bons pesos.
- Escala modular: razão 1,25 (discreta), 1,333 (editorial) ou 1,5–1,618 (impacto). Ex. 1,333 a partir de 16: 16 / 21 / 28 / 38 / 50 / 67 / 89.
- **Entrelinha**: corpo 1,4–1,6; títulos grandes 0,95–1,15.
- **Tracking**: títulos grandes −1% a −3%; caixa-alta e textos pequenos +2% a +8%.
- **Medida** do corpo: 45–75 caracteres por linha.
- Quebras de título pelo sentido: não separe artigo/preposição do substantivo, não deixe palavra de 1–3 letras sozinha no fim da linha, busque blocos de forma agradável (escada ou retângulo, evite "triângulo invertido" desequilibrado).
- Tamanhos mínimos no celular (arte de 1080 px de largura): corpo ≥ 28–32 px; legenda ≥ 24 px; título ≥ 64 px.
- Use aspas e apóstrofos tipográficos (“ ” ‘ ’), travessão (—) e meia-risca (–) corretos.

## 4. Cor

- Proporção 60/30/10 (dominante, secundária, acento) como ponto de partida.
- Contraste mínimo WCAG: 4,5:1 texto normal, 3:1 texto grande (≥ 24 px ou 19 px bold).
- Uma cor de acento para o que deve ser clicado ou lembrado.
- Digital: sRGB. Impressão: CMYK do perfil da gráfica (ex.: Coated FOGRA39 / ISO Coated v2). Preto de texto 100K; preto de chapada rico só em áreas grandes (ex.: 60C 40M 40Y 100K), respeitando o limite de tinta da gráfica.

## 5. Imagem

- Imagem com **um** assunto claro; recorte que reforce a direção do olhar (o olhar do modelo aponta para o texto, não para fora da peça).
- Texto sobre foto: área calma da imagem, overlay/gradiente sutil ou bloco sólido. Nunca sacrifique contraste.
- Resolução: digital no tamanho exato de exportação (×2 para telas retina na web); impressão 300 ppi no tamanho final.
- Tratamento consistente em uma série (mesma temperatura, contraste, grão).

## 6. Componentes de interface (padrão 21st.dev / shadcn)

- Raios consistentes (ex.: 8 / 12 / 16 / 24 px) e um único estilo de sombra.
- Botões: altura 40–48 px, padding horizontal 16–24 px, um primário por tela.
- Cards: imagem + título + meta + tags, com hover que **informa** (leve elevação 2–4 px, zoom 1,02–1,04 na imagem, 200–300 ms).
- Estados sempre desenhados: default, hover, focus visível, active, disabled, loading, vazio, erro.
- Ícones de uma só família, mesmo traço (1,5 ou 2 px) e grade (20/24 px).

## 7. Motion

- Durações: microinteração 120–200 ms; transição de componente 200–350 ms; entrada de seção 400–700 ms.
- Easing: `cubic-bezier(0.2, 0.8, 0.2, 1)` para entradas; nunca linear para UI.
- Anime opacidade e transform (não layout). Escalonamento (stagger) 40–80 ms.
- Respeite `prefers-reduced-motion`.

## 8. Apresentação de case (padrão Behance)

1. Capa com título forte e uma imagem-chave.
2. Contexto e desafio em uma frase.
3. Conceito / ideia central.
4. Sistema: logotipo, cor, tipografia, grafismos, grade.
5. Aplicações reais, do maior para o menor impacto.
6. Detalhes (close de acabamento, tipografia, microinterações).
7. Créditos.
Ritmo: alterne imagens de tela cheia com composições de 2–3 imagens; mantenha um fundo e uma margem consistentes.
