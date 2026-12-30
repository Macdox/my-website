/** Points for a comic burst that fills a box of 2rx by 2ry. Rounded so server and client agree. */
export function starPoints(spikes: number, rx: number, ry: number, inner: number) {
  return Array.from({ length: spikes * 2 }, (_, i) => {
    const angle = (i / (spikes * 2)) * Math.PI * 2;
    // Uneven spikes look hand drawn
    const reach = i % 2 ? inner : 0.88 + ((i * 7) % 5) * 0.03;
    return `${(rx + Math.cos(angle) * rx * reach).toFixed(1)},${(ry + Math.sin(angle) * ry * reach).toFixed(1)}`;
  }).join(" ");
}
