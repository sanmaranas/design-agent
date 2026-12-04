# Behance e 21st.dev: o padrão de referência da Ana

As duas plataformas que definem o nível esperado. **Behance** é a régua de direção de arte, apresentação de cases, motion e audiovisual. **21st.dev** é a régua de interfaces e efeitos digitais (heros animados, shaders, microinterações). Use as duas juntas: o rigor de composição do Behance com a vida e o movimento do 21st.dev.

---

## Behance — [behance.net](https://www.behance.net)

Plataforma da Adobe onde estúdios e criadores publicam cases completos. O que é destacado é escolhido à mão pelo time de curadoria.

### Como pesquisar
- **Galerias curadas** (Graphic Design, Motion, Branding, Illustration, Photography, UI/UX, Packaging, Typography, 3D, entre outras): a melhor porta de entrada. Siga as galerias de interesse.
- **Ordenar por**: *Curated* (curadoria) e *Most Appreciated* para nível profissional; *Most Recent* para o que está surgindo.
- **Filtros**: campo criativo (ex.: Motion Graphics, Typography, Branding, Advertising, Cinematography, Film), **ferramenta** (Photoshop, Illustrator, InDesign, After Effects, Premiere Pro, Lightroom), **cor** (busca por paleta), localização (ex.: Brasil).
- Busque também pelo nome de estúdios e diretores admirados e veja os "Projetos relacionados".

### O que observar num case de nível Behance
1. **Capa**: uma imagem que resume o projeto sozinha (título forte, peça-chave, cor dominante).
2. **Narrativa**: contexto → conceito → sistema → aplicações → detalhes → créditos.
3. **Sistema visual explícito**: grade, tipografia, paleta, grafismos e regras mostrados como peças próprias.
4. **Aplicações em contexto**: mockups realistas e fotografia de produto bem iluminada; do maior impacto para o menor.
5. **Ritmo de rolagem**: alterna tela cheia, composições de 2–3 imagens, GIF/vídeo de motion e respiro.
6. **Motion integrado**: identidades em movimento, logos animados, telas de UI em vídeo.
7. **Consistência**: mesmo fundo, mesmas margens, mesma linguagem do começo ao fim.

### Para audiovisual
- Galeria **Motion** e campos *Motion Graphics*, *Animation*, *Cinematography*, *Film*, *Video Editing* (filtre por After Effects / Premiere Pro).
- Cases de vídeo costumam mostrar **storyboard / styleframes → animatic → frames finais → filme**: use essa sequência ao apresentar propostas de vídeo.
- Estude *styleframes* (quadros-chave que definem o look antes da animação): composição, cor e tipografia de cada cena.

### Como o agente aplica
- Toda proposta de identidade, campanha ou vídeo pode ser apresentada **como um case Behance** (ver `principios.md` §8 e skill `slides-apresentacao`).
- Em vídeo, apresente styleframes antes de animar quando o projeto permitir.
- Referência é princípio, não cópia: anote *por que* funciona e crie original.

---

## 21st.dev — [21st.dev](https://21st.dev)

Catálogo comunitário com mais de 12 mil componentes React + Tailwind (base shadcn/ui), além de templates, temas, **shaders** e ícones animados. Reúne bibliotecas como shadcn/ui, Aceternity UI, Magic UI, Origin UI e Kokonut UI. Visual dominante: **fundo quase preto (#09090b), interface mínima, e o conteúdo carrega a cor e o movimento**.

### Categorias que mais interessam
Heros (animados), Shaders, Backgrounds, Gradients, Text Animation, Cards & grids, Galleries & 3D, Buttons, Navigation, Marquee, Carousel, Modals, Pricing, Testimonials, Footers, componentes de IA (chat, input de voz, loaders).

### Vocabulário de efeitos (exemplos em destaque no site, dez/2026)
| Família | Exemplos | Ideia |
|---|---|---|
| **Shaders / WebGL** | Shader Animation, Animated Shader Background, liquid Shader, Swirl, Liquid Metal Hero/Button | Fundos vivos, gerados em tempo real, com metal líquido, ondas e redemoinhos |
| **Superfícies de pontos e linhas** | Dotted Surface, Wireframe Dotted Globe, Background Paths, Dynamic Wave Canvas, Dot Grid, Animated Grid | Textura técnica e elegante, movimento sutil |
| **Tipografia animada** | Vapour Text Effect, Text Animation, Hero ASCII | Letras que se formam, dissolvem ou viram caracteres |
| **Luz e brilho** | Spotlight Card, Animated Glowing Search Bar, Gradient Button, Gradient Bar Hero | Luz que segue o cursor, bordas com brilho, gradientes como acento |
| **Galerias e 3D** | Circular Gallery, 3D Gallery Photography, CardStack, Hover Preview | Imagens em carrossel 3D, pilhas de cards, prévia ao passar o mouse |
| **Padrões gerativos** | Voronoi, Vector Field, Generative Geometry, Neon Dither | Gráficos algorítmicos, dithering, estética synthwave/neon |
| **Movimento contínuo** | Marquee, Radial Orbital Timeline | Faixas que rolam, órbitas, ritmo constante |

### Como o agente aplica
- **Web e landing pages** (skill `web-e-interface`): pesquise a categoria no 21st.dev, veja estados e animações, e implemente com código e conteúdo próprios. Técnicas: CSS (gradientes, máscaras, `backdrop-filter`), Canvas 2D, WebGL/shaders (GLSL), animação com transform/opacity; sempre com `prefers-reduced-motion` e boa performance no celular.
- **Redes sociais e vídeo**: o mesmo vocabulário vira linguagem de motion: fundos de shader e superfícies de pontos para Reels e vinhetas; tipografia que se forma ou dissolve (vapour/ASCII) em aberturas; brilho que acompanha o assunto; marquee de palavras em transições (skill `motion-design`).
- **Peças estáticas**: congele um frame do efeito como fundo (gradiente de metal líquido, malha de pontos, dithering) e aplique a tipografia por cima, com contraste garantido.
- **Uso com medida**: um efeito protagonista por peça; o efeito serve à mensagem e nunca prejudica a leitura.

---

## Síntese do padrão

| | Behance | 21st.dev |
|---|---|---|
| Ensina | Direção de arte, sistema, narrativa do case, motion e audiovisual | Interação, efeitos, componentes, movimento em tempo real |
| Estética recorrente | Composição rigorosa, tipografia expressiva, fotografia e mockups de alto nível | Fundo escuro, interface mínima, shaders, brilho, tipografia animada |
| Leve para | Identidades, campanhas, carrosséis, apresentações, vídeos | Sites, landing pages, motion para redes, fundos e texturas |

Consultado em 04/12/2026: [21st.dev](https://21st.dev), [21st.dev/llms.txt](https://21st.dev/llms.txt), [21st.dev — patterns](https://21st.dev/community/components/s/pattern.md), [Adobe — Behance community](https://www.adobe.com/ca/products/creativecloud/behance-community.html), [Behance Blog — Curated Galleries](https://medium.com/behance-blog/showcasing-the-creative-worlds-best-work-announcing-curated-galleries-on-behance-ca11a4079f05).
