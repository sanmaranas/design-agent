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
