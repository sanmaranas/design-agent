---
name: producao-illustrator
description: Use ao preparar arquivos de produção no padrão Adobe Illustrator (pranchetas, camadas, vetores, textos editáveis e em curvas, exportações) ou ao orientar a montagem de um layout.
---

# Produção no padrão Illustrator

## Documento

- Uma prancheta por peça, nas dimensões finais; nomes e ordem que espelham a entrega (`Carrossel_01`, `Carrossel_02`…).
- Modo de cor: RGB (sRGB) para digital; CMYK com o perfil da gráfica para impressão.
- Impressão: sangria no documento (normalmente 3 mm; confirmar com a gráfica).
- Unidades: px para digital, mm para impresso.

## Camadas (de cima para baixo)

`Guias` (não imprimível) · `Textos` · `Logo` · `Elementos` · `Imagens` · `Fundo`

## Objetos

- Logotipos, ícones e formas em vetor, sem pontos sobrando (Objeto > Demarcador > Simplificar com critério); contornos expandidos só na cópia de produção.
- Cores como amostras globais nomeadas (ex.: `Marca/Azul 500`).
- Estilos de caractere e parágrafo para títulos, apoio e corpo.
- Imagens vinculadas no mestre; incorporadas na entrega empacotada (Arquivo > Pacote) quando pedido.

## Versões de arquivo

- `Nome_Mestre.ai` — textos editáveis.
- `Nome_Curvas.ai` / PDF — textos convertidos em curvas (Tipo > Criar contornos), quando a produção exigir.
- Exportações finais (ver CLAUDE.md, Formatos de entrega).

## Quando o agente não tiver o Illustrator

Produza o que for possível de fato (SVG com objetos e camadas em `<g id="...">`, PDF, PNG) e entregue a **spec de montagem** (`templates/spec-de-montagem.md`) com dimensões, coordenadas, fontes, tamanhos, cores e camadas, para reprodução exata no Illustrator. Diga claramente que se trata de SVG/PDF e não de `.ai`.
