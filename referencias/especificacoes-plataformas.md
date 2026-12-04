# Especificações por plataforma

Valores de partida (dez/2026). As plataformas mudam com frequência: **confira a especificação atual antes da arte final** e atualize este arquivo quando mudar.

## Instagram
| Peça | Dimensão | Proporção | Observações |
|---|---|---|---|
| Feed / carrossel retrato | 1080×1350 ou 1080×1440 | 4:5 ou 3:4 | A grade do perfil exibe 3:4: mantenha o essencial no centro |
| Feed quadrado | 1080×1080 | 1:1 | |
| Carrossel | até 20 itens | todos na mesma proporção | O 1º slide define o corte dos demais |
| Stories | 1080×1920 | 9:16 | Livre ~250 px no topo e ~250–340 px na base |
| Reels | 1080×1920 | 9:16 | Área segura central ~1080×1420; capa 1080×1920, com o centro 3:4 legível no grid |
| Foto de perfil | 320×320 (exibida em círculo) | 1:1 | |

## TikTok
| Vídeo | 1080×1920, 9:16 | Livre ~150 px topo, ~400 px base e ~120 px à direita (botões) |

## YouTube
| Peça | Dimensão |
|---|---|
| Vídeo | 1920×1080 (16:9), 4K 3840×2160 |
| Shorts | 1080×1920 (9:16) |
| Miniatura | 1280×720, JPG/PNG, < 2 MB |
| Banner do canal | 2560×1440; área segura 1546×423 central |

## LinkedIn
| Peça | Dimensão |
|---|---|
| Post imagem | 1200×1200 ou 1080×1350 |
| Documento (carrossel) | PDF 1080×1350 ou 1920×1080 |
| Vídeo | 1920×1080, 1080×1080 ou 1080×1350 |

## Outros
| Plataforma | Peça | Dimensão |
|---|---|---|
| Facebook | Feed | 1080×1350 / 1080×1080 |
| Pinterest | Pin | 1000×1500 (2:3) |
| X | Imagem | 1600×900 (16:9) ou 1080×1350 |
| WhatsApp | Status | 1080×1920 |

## Vídeo — técnico
| Destino | Codec | Resolução / fps | Áudio |
|---|---|---|---|
| Redes sociais | MP4 H.264 (ou H.265) | resolução do canal; 30 fps (24/25 por estética) | AAC 48 kHz, ≈ −14 LUFS, pico ≤ −1 dBTP |
| YouTube | MP4 H.264 | 1080p/4K, fps de captação | AAC 48 kHz, ≈ −14 LUFS |
| Master | MOV ProRes 422 HQ / 4444 (alfa) | nativo | PCM 48 kHz 24-bit |
| TV | conforme a emissora | 1080i/p, 29,97 ou 25 fps | −23 LUFS (EBU R128) ou −24 LKFS (ATSC) |
| Cinema / festival | DCP ou ProRes, conforme regulamento | 2K/4K, 24 fps | 5.1 ou estéreo conforme regulamento |

## Legendas
SRT UTF-8; até 2 linhas, ~42 caracteres/linha, ~15–17 caracteres/segundo, mínimo ~1 s na tela.

Fontes: [Buffer](https://buffer.com/resources/instagram-image-size/), [Sked Social](https://skedsocial.com/blog/best-instagram-image-and-video-size-recommendations), [Oktopost — grid 2026](https://www.oktopost.com/blog/instagram-grid-size-guide/).
