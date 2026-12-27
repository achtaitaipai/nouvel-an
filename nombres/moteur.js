// pour chaque nombre : largeur et hauteur de la photo, puis place du nombre (x, y, largeur, hauteur, en fractions)
const PHOTOS = [[768, 1024, 0.502, 0.763, 0.092, 0.095], [768, 1024, 0.8203, 0.5195, 0.0964, 0.1328], [902, 1024, 0.4387, 0.4583, 0.1981, 0.2083], [960, 639, 0.9604, 0.9063, 0.0229, 0.0469], [768, 1024, 0.3646, 0.2812, 0.0729, 0.0664], [1024, 768, 0.1504, 0.6745, 0.0488, 0.0807], [869, 1024, 0.623, 0.4824, 0.0161, 0.0176], [1024, 768, 0.4297, 0.4453, 0.123, 0.1016], [1024, 768, 0.6914, 0.1693, 0.0332, 0.0547], [540, 720, 0.5667, 0.2111, 0.0889, 0.0833], [490, 653, 0.4571, 0.1223, 0.2082, 0.107], [1024, 768, 0.6953, 0.7448, 0.0312, 0.0312], [1024, 768, 0.4512, 0.3542, 0.0762, 0.0573], [768, 1024, 0.6328, 0.4863, 0.0521, 0.0273], [768, 1024, 0.612, 0.9063, 0.0347, 0.0293], [848, 1024, 0.8066, 0.4434, 0.0283, 0.0176], [1024, 768, 0.1777, 0.5703, 0.1074, 0.099], [1024, 613, 0.4395, 0.596, 0.2728, 0.3418], [476, 500, 0.4538, 0.464, 0.0294, 0.044], [500, 375, 0.236, 0.2819, 0.048, 0.0585], [570, 760, 0.2211, 0.4342, 0.0596, 0.0263], [1024, 768, 0.9199, 0.6302, 0.0215, 0.0234], [577, 1024, 0.3426, 0.2871, 0.3218, 0.127], [500, 375, 0.616, 0.5585, 0.068, 0.0851], [768, 1024, 0.3333, 0.207, 0.0427, 0.0312], [960, 720, 0.4771, 0.1333, 0.0396, 0.0444], [576, 1024, 0.8403, 0.0156, 0.0486, 0.0156], [640, 640, 0.8781, 0.8406, 0.0625, 0.0281], [760, 1024, 0.2421, 0.0984, 0.2131, 0.1236], [1024, 684, 0.4375, 0.3684, 0.0332, 0.0263], [1024, 576, 0.3535, 0.625, 0.166, 0.184], [768, 1024, 0.3854, 0.4141, 0.0469, 0.0293], [1024, 576, 0.5273, 0.4167, 0.0273, 0.0417], [768, 1024, 0.516, 0.5914, 0.0823, 0.0463], [1024, 768, 0.375, 0.6778, 0.065, 0.067], [1024, 956, 0.6012, 0.2259, 0.0107, 0.0105], [768, 1024, 0.5781, 0.4961, 0.0208, 0.0098], [800, 600, 0.2248, 0.5747, 0.0169, 0.0377], [768, 1024, 0.3464, 0.207, 0.026, 0.0098], [1024, 680, 0.5267, 0.1559, 0.0166, 0.0265], [768, 1024, 0.6639, 0.5859, 0.0705, 0.0488], [577, 1024, 0.5121, 0.4883, 0.0588, 0.0234], [249, 500, 0.618, 0.164, 0.07, 0.068], [576, 1024, 0.4132, 0.4609, 0.1979, 0.0723], [400, 223, 0.5718, 0.4122, 0.0339, 0.0747], [768, 1024, 0.4812, 0.6523, 0.076, 0.0508], [375, 500, 0.6692, 0.4885, 0.0484, 0.1021], [1024, 768, 0.4125, 0.9371, 0.0219, 0.0216], [576, 1024, 0.659, 0.5091, 0.0962, 0.0455], [765, 1024, 0.3316, 0.543, 0.0366, 0.043], [768, 1024, 0.6782, 0.1746, 0.1437, 0.0996], [1024, 521, 0.8457, 0.3563, 0.0145, 0.0345], [768, 1024, 0.3776, 0.543, 0.1302, 0.0625], [1024, 768, 0.4905, 0.5052, 0.0361, 0.0547], [768, 1024, 0.3877, 0.5879, 0.0316, 0.0176], [1024, 768, 0.4668, 0.4115, 0.1777, 0.1849], [1024, 768, 0.2617, 0.8438, 0.0508, 0.0495], [1024, 768, 0.4873, 0.6224, 0.0264, 0.0339], [1024, 748, 0.7363, 0.4813, 0.0488, 0.0535], [768, 1024, 0.946, 0.5137, 0.0273, 0.0176]];
const deux = (n) => String(n).padStart(2, "0");

/** La photo à l'échelle `e`, centrée sur son nombre, sans laisser de bord noir. */
const placer = ([l, h, x, y, bl, bh], L, H, e) => {
  const caler = (p, taille, cadre) => Math.min(0, Math.max(cadre - taille, p));
  return { e, x: caler(L / 2 - (x + bl / 2) * l * e, l * e, L), y: caler(H / 2 - (y + bh / 2) * h * e, h * e, H) };
};
/** La plus petite échelle qui remplit le cadre. */
const remplir = ([l, h], L, H) => Math.max(L / l, H / h);
const large = (p, L, H) => placer(p, L, H, remplir(p, L, H));
/** Le nombre le plus grand possible. */
const serree = (p, L, H) =>
  placer(p, L, H, Math.max(Math.min((0.7 * L) / (p[4] * p[0]), (0.5 * H) / (p[5] * p[1])), remplir(p, L, H)));
const css = ({ e, x, y }) => `translate(${x}px, ${y}px) scale(${e})`;

/** Remplit un cadre ; rend de quoi y montrer un nombre. `attente`, `duree` : plan large, puis zoom (ms). */
function creerCadre(cadre, nombre, [attente, duree]) {
  // chargées au fur et à mesure : un téléphone n'a pas à tout garder en mémoire
  const images = [];
  const preparer = (n) => {
    if (images[n]) return images[n];
    const img = cadre.appendChild(new Image());
    img.src = `nombres/${deux(n)}.jpg`;
    img.alt = String(n);
    return (images[n] = img);
  };
  let montre = -1;
  const montrer = (n, zoomer = true, forcer = !zoomer) => {
    if (n === montre && !forcer) return;
    if (montre >= 0) images[montre].style.visibility = "hidden";
    montre = n;
    const img = preparer(n);
    // les suivantes du décompte
    for (let k = 1; k <= Math.min(8, nombre - 1); k++) preparer((n - k + nombre) % nombre);
    const { clientWidth: L, clientHeight: H } = cadre;
    const fin = css(serree(PHOTOS[n], L, H));
    img.getAnimations().forEach((a) => a.cancel());
    img.style.transform = fin;
    img.style.visibility = "visible";
    if (zoomer && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      img.animate([{ transform: css(large(PHOTOS[n], L, H)) }, { transform: fin }], {
        delay: attente, duration: duree, easing: "ease-in-out", fill: "backwards",
      });
  };
  return { montrer, preparer };
}
