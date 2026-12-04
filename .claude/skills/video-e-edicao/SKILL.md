---
name: video-e-edicao
description: Use para editar ou montar vídeos de qualquer formato (Reels, TikTok, Shorts, YouTube, publicidade, institucional, videoclipe), com narrativa, ritmo, cortes, cor, áudio, legendas e exportação.
---

# Vídeo e edição

## 1. Pré-edição
- Briefing: objetivo, canal, duração, proporção, público, mensagem, CTA, material disponível (brutos, trilha, locução, logos, legendas aprovadas).
- Especificações do canal em `referencias/especificacoes-plataformas.md`.
- Organize o projeto: pastas `01_Brutos`, `02_Audio`, `03_Graficos`, `04_Musica`, `05_Exports`; nomeie clipes e marque os bons takes.
- Roteiro ou estrutura em blocos com minutagem (ex.: 0–3 s gancho; 3–20 s desenvolvimento; 20–30 s CTA).

## 2. Narrativa e ritmo
- **Gancho** nos primeiros 1–3 s em vídeos sociais (imagem forte, pergunta, movimento, texto na tela).
- Uma ideia por plano; corte quando a informação do plano se esgota.
- Ritmo coerente com a trilha e o tom: cortes no tempo musical em peças rítmicas; respiro em peças emocionais.
- Varie escalas de plano (aberto → médio → close) para dar progressão.
- Termine com conclusão ou CTA claro e marca.

## 3. Precisão dos cortes
- Corte na ação (match on action), no olhar ou no som; evite jump cuts não intencionais.
- Respeite o eixo de 180° e a continuidade de direção, figurino e objetos.
- Use L-cut e J-cut para fluidez em falas e entrevistas.
- Sem frames pretos, flashes ou frames duplicados nas emendas: confira quadro a quadro.

## 4. Cor
- Primeiro **correção** (exposição, balanço de branco, contraste, igualar câmeras), depois **grade** (look).
- Log/RAW: aplique a LUT de conversão correta antes do look.
- Continuidade de cor entre planos da mesma cena; tons de pele naturais (confira no vectorscópio).
- Look a serviço do tom (quente/acolhedor, frio/tecnológico, dessaturado/documental).

## 5. Áudio
- Diálogo inteligível acima de tudo: limpe ruído, equalize, comprima com moderação.
- Mix em camadas: voz > efeitos > trilha (duck da música sob a fala).
- Loudness: redes e streaming ≈ −14 LUFS integrado, pico real ≤ −1 dBTP; TV conforme a emissora (ex.: −23 LUFS EBU R128).
- Trilha e efeitos **licenciados** para o uso; nunca música protegida sem licença.
- Sem cliques nas emendas (micro fades de 2–4 frames).

## 6. Legendas e texto na tela
- Texto exato do aprovado; ortografia e nomes conferidos.
- Até 2 linhas, ~42 caracteres por linha, ~15–17 caracteres por segundo, mínimo ~1 s na tela.
- Quebra por sentido; sincronizar entrada com a fala (±2 frames).
- Na área segura da plataforma, fora da interface (botões, legenda do post).
- Social: legendas "queimadas" estilizadas são comuns (muita gente assiste sem som); entregue também SRT quando pedido.

## 7. Transições, efeitos e motion
- Corte seco é o padrão. Transição/efeito só quando servir à mensagem (passagem de tempo, mudança de assunto, ritmo).
- Grafismos e lower thirds no sistema visual da marca (skill `motion-design`).

## 8. Exportação
- Publicação: MP4 H.264 (ou H.265), resolução e fps do material/canal, bitrate alto (ex.: 1080p ≈ 16–20 Mbps; 4K ≈ 45–60 Mbps), áudio AAC 48 kHz 320 kbps.
- Master: MOV ProRes 422 HQ (ou o codec pedido).
- Legendas: `Video_Legendas.srt` (UTF-8).
- Capa: PNG/JPG nas dimensões do canal, título legível na miniatura.
- Projeto aberto: projeto real (Premiere/DaVinci/etc.) com mídia consolidada, quando disponível.

## 9. Conferência
Assista ao **arquivo exportado** inteiro: imagem, cor, cortes, áudio (com fones e caixa de som), legendas, duração, proporção, primeiro e último frame. Corrija e exporte de novo antes de entregar.
