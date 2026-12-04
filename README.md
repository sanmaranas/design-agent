# design-agent

Agente de IA de design e audiovisual com o padrão de um **designer gráfico sênior, diretor de arte e editor audiovisual** que domina o ecossistema Adobe (Illustrator, Photoshop, Premiere Pro, After Effects). Funciona com o Claude Code: as regras ficam em `CLAUDE.md` e os procedimentos em `.claude/skills/`.

## O que ele faz

- Peças para redes sociais (posts, carrosséis, stories, Reels), freelas em pacote para Instagram, apresentações editáveis, landing pages, identidade visual, peças publicitárias, embalagens e materiais impressos.
- Vídeo de todos os formatos: social, publicidade, videoclipe, documentário, séries e cinema; motion design; fotografia e tratamento.
- Avaliações com correções exatas e adaptações entre formatos.
- Direção de arte a partir de briefing e referências, com composição original.
- Revisões cirúrgicas que preservam o que já foi aprovado.
- Preparação de arquivos para publicação e para gráfica, com conferência final.

## Estrutura

```
CLAUDE.md                     regras do agente (lidas automaticamente pelo Claude Code)
referencias/
  behance-e-21st.md           o padrão principal: como pesquisar e aplicar Behance e 21st.dev
  plataformas.md              onde buscar referência e o que estudar em cada uma
  principios.md               grade, tipografia, cor, imagem, motion, componentes
  audiovisual.md              onde e como estudar cinema, séries, documentário, publicidade
  especificacoes-plataformas.md  dimensões, áreas seguras, codecs, loudness, legendas
  tendencias-2026.md          linguagens visuais em alta e como usar sem datar a peça
.claude/skills/
  briefing-e-direcao/         do briefing ao conceito visual
  tipografia-e-composicao/    hierarquia, quebras, grade, ajuste fino
  carrossel-social/           carrosséis e posts para celular
  slides-apresentacao/        decks nível Behance
  web-e-interface/            landing pages e UI (padrões 21st.dev / Awwwards)
  producao-illustrator/       pranchetas, camadas, vetores, exportação
  arte-final-impressao/       sangria, CMYK, PDF, provas
  revisao-de-pecas/           aplicar alterações sem quebrar o aprovado
  imagens-e-logotipos/        fotos do cliente, imagens geradas, logos e textos exatos
  embalagem-e-acabamentos/    gabarito, faca, verniz, branco de apoio
  avaliacao-e-adaptacao/      crítica com correções e adaptação de formatos
  arquivo-aberto/             arquivo-fonte editável e o que informar na entrega
  freela-redes-sociais/       pacotes de posts, carrosséis, Reels e stories para clientes
  video-e-edicao/             narrativa, ritmo, cortes, cor, áudio, legendas, exportação
  cinema-e-documentario/      linguagem de câmera, estrutura, entrevistas, séries, festivais
  motion-design/              animação gráfica, tipografia em movimento, logos animados
  fotografia-e-tratamento/    direção de foto, tratamento, retoque, colagem
templates/
  briefing.md  checklist-entrega.md  nomenclatura.md  spec-de-montagem.md
  web/tokens.css              tokens de design para peças em HTML/CSS
```

## Como usar

1. Abra o repositório no Claude Code (terminal, desktop ou claude.ai/code).
2. Peça a peça normalmente, por exemplo: *"Carrossel de 6 slides para lançar o curso X, público iniciante, paleta da marca em anexo."*
3. O agente lê o briefing, escolhe a skill, propõe a direção e entrega a prévia; depois a arte final no formato certo.

Para usar em outro projeto, copie `CLAUDE.md`, `.claude/skills/`, `referencias/` e `templates/` para a raiz dele.
