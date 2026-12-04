---
name: web-e-interface
description: Use para landing pages, portfólios web, componentes e telas de interface em HTML/CSS/JS, seguindo padrões de 21st.dev, Awwwards e Mobbin.
---

# Web e interface

## Estrutura de landing page

1. Navegação enxuta (logo, 3–5 links, um CTA).
2. Hero: título de valor + subtítulo + CTA primário (+ secundário) + visual/prova.
3. Prova social (logos, números, depoimento).
4. Benefícios/recursos (bento grid ou 3 colunas).
5. Demonstração/cases.
6. Preço ou próxima etapa.
7. FAQ.
8. CTA final + rodapé.
Corte o que o objetivo não pede.

## Construção

- Parta de `templates/web/tokens.css` (cores, escala tipográfica, espaçamento, raios, sombras, motion).
- HTML semântico (`header`, `nav`, `main`, `section`, `article`, `footer`), um `h1`.
- Mobile first; breakpoints 640 / 1024 / 1280 px; grade com CSS Grid.
- Componentes no padrão 21st.dev/shadcn: estados completos (hover, focus-visible, active, disabled), raio e sombra consistentes.
- Cards com hover suave (translateY −2 a −4 px, sombra, zoom 1,03 na imagem, 250 ms).
- Filtros/abas acessíveis (`button` com `aria-pressed` ou `role="tab"`); modais com `dialog`, foco preso, Esc para fechar, retorno do foco.
- Imagens com `alt`, `loading="lazy"`, dimensões declaradas.
- `prefers-reduced-motion` e `prefers-color-scheme` quando fizer sentido.
- Arquivo único quando pedido (CSS e JS inline, sem dependências externas obrigatórias).

## Verificação

- Abra no navegador (Playwright) em 375, 768 e 1440 px; capture e revise as telas.
- Contraste WCAG AA, navegação por teclado, sem rolagem horizontal.
- Console sem erros.

## Referências por componente

Em [21st.dev](https://21st.dev) pesquise pelo tipo (hero, pricing, testimonials, navbar, bento, footer) para ver variações e estados; em [Mobbin](https://mobbin.com) veja o fluxo real; em [Awwwards](https://www.awwwards.com)/[Godly](https://godly.website) veja motion e tipografia. Recrie com código e conteúdo próprios.
