import { u, h as hosts } from './url_Ch-I_CUs.mjs';

const heroArt = {
  "the-pleasure-of-being-persuaded": u("/covers/peitho-hero-2026-12.jpg"),
  "owning-the-words": u("/covers/owning-the-words-hero.jpg")
};
const heroFocus = {
  "owning-the-words": "center top"
};
const authorAvatars = Object.fromEntries(
  hosts.filter((h) => h.photo).map((h) => [h.name, u(h.photo)])
);

export { heroArt as a, authorAvatars as b, heroFocus as h };
