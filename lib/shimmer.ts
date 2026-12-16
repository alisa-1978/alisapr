/**
 * Animated shimmer used as the placeholder for every content image (next/image
 * `placeholder`). It fills the image's reserved box until the real file loads,
 * so the layout never jumps and the visitor sees a loading state.
 */
const svg =
  "<svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='320' height='200' viewBox='0 0 320 200' preserveAspectRatio='none'>" +
  "<defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='0'>" +
  "<stop offset='0.2' stop-color='#f6e9de'/><stop offset='0.5' stop-color='#fff8f2'/><stop offset='0.8' stop-color='#f6e9de'/>" +
  "</linearGradient></defs>" +
  "<rect width='320' height='200' fill='#f6e9de'/>" +
  "<rect id='r' width='320' height='200' fill='url(#g)'/>" +
  "<animate xlink:href='#r' attributeName='x' from='-320' to='320' dur='1.4s' repeatCount='indefinite'/>" +
  "</svg>";

export const shimmer = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` as `data:image/${string}`;
