// Flat drawings for the Real world page. Each is [tile colour, shapes]; keys match the icons chosen in the editor.
{
const p = (d, fill = 'none') => `<path d="${d}" fill="${fill}"/>`, c = (x, y, r, fill = '#fff') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`, b = (x, y, w, h, r, fill = '#fff') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const RED = '#e0474c', SUN = '#ffd93b', SKY = '#7cc3ea', MINT = '#93d3ba', TAN = '#d29a62', pink = '#ffd2cd', blue = '#d3ebf8', mint = '#d5eee3', sun = '#ffe987';
const ART = {
  muffin: [pink, p('M15 32h34l-5 22H20z', RED) + p('M24 33l2.5 21M32 33v21M40 33l-2.5 21') + p('M13 33c-6-8 1-15 8-15 3-9 19-9 22 0 8 0 14 7 8 15z', TAN) + c(25, 25, 2, '#191919') + c(35, 20, 2, '#191919') + c(41, 27, 2, '#191919')],
  owl: [sun, p('M32 18c-6-5-14-5-22-4v34c8-1 16-1 22 4 6-5 14-5 22-4V14c-8-1-16-1-22 4z', '#fff') + p('M32 18v34M16 23c4-.4 7 0 10 1.500M16 31c4-.4 7 0 10 1.500M16 39c4-.4 7 0 10 1.5') + p('M41 14.500v17l4-3.5 4 3V13.5', RED)],
  soap: [mint, b(9, 30, 46, 23, 10, MINT) + b(17, 36.5, 30, 10, 5, 'none') + c(20, 18, 7) + c(36, 13, 5) + c(47, 21, 3.5)],
  cup: [blue, p('M33 16l4-11h7') + p('M19 23h26l-4 33H23z', '#fff') + p('M20.3 33h23.400l-1.5 12H21.800z', SKY) + b(15, 15, 34, 8, 3, RED)],
  box: [sun, p('M32 9l21 11v24L32 55 11 44V20z', TAN) + p('M11 20l21 11 21-11M32 31v24')],
  camera: [pink, p('M21 21l4-8h14l4 8') + b(7, 20, 50, 33, 8, RED) + c(32, 36, 11) + c(32, 36, 5.5, SKY) + c(49, 28, 2, '#fff')],
  gamepad: [blue, p('M20 19h24c10 0 15 26 9 31-6 4-10-9-14-9H25c-4 0-8 13-14 9-6-5-1-31 9-31z', '#fff') + p('M21 25v10M16 30h10') + c(41, 33, 2.8, RED) + c(47, 27, 2.8, SUN)],
  dumbbell: [mint, b(19, 29, 26, 6, 0, '#fff') + b(12, 18, 9, 28, 3, RED) + b(43, 18, 9, 28, 3, RED) + b(6, 24, 6, 16, 2, SUN) + b(52, 24, 6, 16, 2, SUN)],
  shuttle: [sun, `<g transform="rotate(28 32 32)">` + p('M24 42L13 11l9.5 4L32 9l9.5 6 9.5-4-11 31z', '#fff') + p('M22.5 15L28 42M32 9v33M41.5 15L36 42M18 26h28') + p('M23 42h18v4a9 9 0 0 1-18 0z', RED) + '</g>'],
  goggles: [blue, p('M7 25l-5-4M57 25l5-4M28 26h8') + b(6, 16, 22, 18, 8, SKY) + b(36, 16, 22, 18, 8, SKY) + p('M12 24c1-2 3-3 5-3M42 24c1-2 3-3 5-3M6 46c4-5 9-5 13 0s9 5 13 0 9-5 13 0 9 5 13 0M12 55c4-4 7-4 10 0s7 4 10 0 7-4 10 0 7 4 10 0')],
  watch: [pink, p('M8 21c4 5 11 5 14-1l15 14c5 4 19 3 19 12v2H8z', RED) + p('M8 44h48v3a5 5 0 0 1-5 5H8z', '#fff') + p('M27 25l-5 5M32 30l-5 5M37 34l-4 5')],
  candy: [mint, p('M20 42L5 22l27 15z', '#fff') + p('M32 38L24 8l22 28z', RED) + p('M43 40l6-26 10 6-6 2-3 20z', '#fff') + p('M14 40l18-4 19 4-15 14H28z', '#fff') + p('M32 36v18')],
  mic: [sun, b(23, 7, 18, 30, 9, SKY) + p('M23 18h7M23 26h7') + p('M15 28a17 17 0 0 0 34 0M32 45v10M22 55h20')],
  fire: [pink, p('M26 12h26a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5h-2v7l-8-7H26a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5z', '#fff') + p('M12 25h22a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H23l-8 7v-7h-3a5 5 0 0 1-5-5V30a5 5 0 0 1 5-5z', RED) + c(16, 36.5, 1.5, '#191919') + c(23, 36.5, 1.5, '#191919') + c(30, 36.5, 1.5, '#191919')],
  water: [blue, b(11, 8, 32, 44, 4) + p('M18 18h18M18 26h12M18 34h7') + p('M46 47l9 9') + c(38, 38, 11, SKY) + p('M33 37c0-3 2-5 5-5')],
  grass: [sun, p('M18 38l4 15h8l-4-15', '#fff') + p('M11 25h11v14H11a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z', '#fff') + p('M22 25l23-13v40L22 39z', RED) + p('M51 24c4 5 4 11 0 16M56 18c7 9 7 19 0 28')]
};
window.art = k => { const [, s] = Object.hasOwn(ART, k) ? ART[k] : ART.box; return `<span class="art"><svg viewBox="0 0 64 64" fill="none" stroke="#191919" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${s}</svg></span>`; };
}
// badge shapes, used in both worlds: [outline, colour]
window.BADGES = {flame:['M32 2C36 16 54 22 54 40A22 22 0 0 1 10 40C10 30 17 26 19 16C25 20 27 24 28 27C32 20 33 12 32 2Z','#ff8a3d'],drop:['M32 2C40 18 54 28 54 42A22 21 0 0 1 10 42C10 28 24 18 32 2Z','#5cc4f5'],leaf:['M32 2C58 16 58 44 32 62C6 44 6 16 32 2Z','#6fd06a'],bolt:['M38 2L10 36H27L22 62L54 24H36Z','#ffd23e'],star:['M32 2L41 22L62 24L46 39L51 61L32 49L13 61L18 39L2 24L23 22Z','#ffd23e'],gem:['M16 6H48L62 24L32 62L2 24Z','#f08bb5']};
// the same badges as plain line icons, for the Real world page
{
const d = { star: 'M20 12h24v12a12 12 0 0 1-24 0zM20 16h-8c0 8 3 12 9 13M44 16h8c0 8-3 12-9 13M32 36v10M22 52h20M26 46h12', bolt: 'M10 48l15-15 9 9 20-23M41 19h13v13', gem: 'M22 8l10 16L42 8M32 24a14 14 0 1 0 .01 0M32 32v12M28 35l4-3', flame: 'M32 10a22 22 0 1 0 .01 0M32 20a12 12 0 1 0 .01 0M32 30a2 2 0 1 0 .01 0', drop: 'M12 27h11l23-13v36L23 37H12zM18 37l4 14h7l-4-13M53 26c3 4 3 8 0 12', leaf: 'M32 14l26 12-26 12L6 26zM17 32v13c8 7 22 7 30 0V32M58 26v15' };
window.medal = k => `<span class="art"><svg viewBox="0 0 64 64" fill="none" stroke="#191919" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${Object.hasOwn(d, k) ? d[k] : d.star}"/></svg></span>`;
}
