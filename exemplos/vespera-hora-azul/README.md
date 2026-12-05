# Véspera · Hora Azul (peça de teste)

Carrossel de Instagram 3:4 (1080×1440, 5 slides) para uma marca fictícia de perfume, criado a partir da referência `referencias/skylrk.md`.

| Slide | Função |
|---|---|
| 01 Capa | Produto flutuando sobre o horizonte ciano × ferrugem; "Hora azul" |
| 02 Díptico | Figura em motion blur + frasco em queda; "Entre o dia e a noite" |
| 03 Produto | Frasco em destaque e notas olfativas |
| 04 Mosaico | Quatro quadros (produto, figuras, macro do líquido); "Quando a cidade muda de cor" |
| 05 Serviço | Lançamento: data, local, horário, @ |

As "fotos" são renders procedurais em Canvas 2D (`lib.js`): campos de cor desfocados, frasco de vidro, figura em movimento por múltiplas exposições, halation, aberração cromática e grão. Para gerar os PNGs: `node shoot.js` (Playwright) com `slides.html` aberto na mesma pasta; `slides.html?bg=1` gera só as imagens, sem texto.

Em produção real, substitua os renders por fotografia (ver direção de foto em `referencias/skylrk.md` §3) e mantenha a tipografia e a grade.

## Reel 9:16 (15 s, 30 fps)

`video.html` anima os mesmos elementos em 5 planos (0–3 s capa, 3–6 s figura, 6–8,5 s queda do frasco, 8,5–11,5 s produto e notas, 11,5–15 s lançamento), com vazamento de luz quente nos cortes e grão animado. `node rec.js` grava os quadros; `trilha2.py` sintetiza a trilha original (house francesa, 120 bpm, cortes na batida). Mix: −14 LUFS, pico ≤ −1,5 dBTP.

Exportação: MP4 H.264 18 Mbps + AAC 320 kbps (publicação), versão sem trilha (para adicionar música licenciada no próprio Instagram), master ProRes 422 HQ e capa PNG.

## Reel v3 (20 s, shader)

`v3.html`: líquido em shader WebGL (domain warping), frasco como lente de vidro com refração e dispersão, horizonte ciano × ferrugem e tipografia na batida (120 bpm). Gravar com `PG=v3.html node rec2.js "" frames3`; trilha em `trilha3.py`.

## Reel v3 (20 s, shader)

`v3.html`: líquido em shader WebGL (domain warping), frasco como lente de vidro com refração e dispersão, horizonte ciano × ferrugem e tipografia na batida (120 bpm). Gravar com `PG=v3.html node rec2.js "" frames3`; trilha em `trilha3.py`.
