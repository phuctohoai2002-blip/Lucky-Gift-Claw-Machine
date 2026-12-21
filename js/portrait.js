
"use strict";
// Six silhouettes × five palettes. Identity follows the seat, never the secret role.
function portrait(i){
  const ink="#101719", tone=["#e5b985","#bb8261","#e5c9a6","#a76148","#d89d79"][i%5];
  const coat=["#456366","#843e35","#675b43","#445263","#61515a"][i%5];
  const hair=[
    "M3 24L14 16 18 5 32 8 44 5 50 18 62 24 36 21Z",
    "M10 54Q1 2 31 4Q58 1 54 53L45 42 44 21 26 13 19 29 18 46Z",
    "M12 27L8 13 17 15 15 6 26 10 40 3 53 13 48 30 42 18 20 21 16 31Z",
    "M12 29Q5 9 24 10A10 10 0 1 1 41 10Q56 14 49 32L43 22 30 16 18 26Z",
    "M11 26Q9 4 33 5Q54 6 52 26L45 23 17 23ZM8 26L18 19 54 21 57 26Z",
    "M5 48Q-1 33 12 24Q5 4 29 6Q53 0 54 25Q65 41 56 50L44 43 45 19 33 26 35 18 17 28 18 46Z"
  ][i%6];
  return `<svg class="portrait" aria-hidden="true" viewBox="0 0 64 64" fill="${ink}">
    <rect width="64" height="64" fill="${coat}"/><circle cx="32" cy="31" r="26" fill="#ebdcb2" opacity=".5"/>
    <path d="M0 64L6 54 24 46V36H40V46L58 54 64 64"/>
    <path fill="${tone}" d="M15 21Q28 -3 49 20L46 37 36 47H28L18 38Z"/>
    <path opacity=".33" d="M32 16L49 19 46 37 36 47H30L37 36 31 35Z"/>
    <path d="${hair}"/><path stroke="${ink}" stroke-width="2.5" d="M20 29L28 30M36 30L44 28M28 40H36"/>
    ${i%3===2?'<path d="M15 27H49L44 35H35L32 30 29 35H20Z"/>':i%3===1?'<g stroke="#171919" fill="none" stroke-width="2"><circle cx="24" cy="31" r="6"/><circle cx="40" cy="31" r="6"/><path d="M30 30H34"/></g>':''}
    <path fill="${coat}" d="M8 41L24 45 31 64 10 51 16 50ZM56 41L40 45 33 64 54 51 48 50Z"/>
    <path fill="#e5d6ba" d="M25 47L32 52 39 47 32 62Z"/>
  </svg>`;
}
