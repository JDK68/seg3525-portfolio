// icons.jsx — three themed icon sets for the card faces + UI glyphs
const S = (p) => {
  const { size = 40, vb = 24, children, fill = "none", sw = 1.7, ...rest } = p;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${vb} ${vb}`} fill={fill}
         stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" {...rest}>
      {children}
    </svg>
  );
};

/* ——— UI glyphs ——— */
const UiClock = (p) => <S {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></S>;
const UiBolt = (p) => <S {...p}><path d="M13 2L4 14h6l-1 8 9-12h-6z" /></S>;
const UiLeaf = (p) => <S {...p}><path d="M5 18c0-7 5-12 14-12 0 9-5 14-12 14-1 0-2-.2-2-.2z" /><path d="M9 17c2-4 4-6 7-7.5" /></S>;
const UiArrow = (p) => <S {...p}><path d="M5 12h13M13 6l6 6-6 6" /></S>;
const UiArrowL = (p) => <S {...p}><path d="M19 12H6M11 6l-6 6 6 6" /></S>;
const UiRefresh = (p) => <S {...p}><path d="M20 11a8 8 0 0 0-14-4M4 13a8 8 0 0 0 14 4" /><path d="M18 3v4h-4M6 21v-4h4" /></S>;
const UiCheck = (p) => <S {...p}><path d="M5 12.5l4.2 4.2L19 7" /></S>;
const UiTrophy = (p) => <S {...p}><path d="M7 4h10v4a5 5 0 0 1-10 0z" /><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" /><path d="M12 13v4M8.5 20h7M10 17h4l.5 3h-5z" /></S>;
const UiGrid = (p) => <S {...p}><rect x="4" y="4" width="7" height="7" rx="1.4" /><rect x="13" y="4" width="7" height="7" rx="1.4" /><rect x="4" y="13" width="7" height="7" rx="1.4" /><rect x="13" y="13" width="7" height="7" rx="1.4" /></S>;
const UiTarget = (p) => <S {...p}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></S>;
const UiBrain = (p) => <S {...p}><path d="M9 4a2.5 2.5 0 0 0-2.5 2.5A2.5 2.5 0 0 0 5 9c0 1 .5 1.6.5 2.5C5.5 13 5 13.5 5 15a2.5 2.5 0 0 0 4 2v-13z" /><path d="M15 4a2.5 2.5 0 0 1 2.5 2.5A2.5 2.5 0 0 1 19 9c0 1-.5 1.6-.5 2.5C18.5 13 19 13.5 19 15a2.5 2.5 0 0 1-4 2v-13z" /><path d="M9 4a2 2 0 0 1 3 1 2 2 0 0 1 3-1M9 17a2 2 0 0 0 3 1 2 2 0 0 0 3-1" /></S>;

/* ——— THEME: Nature ——— */
const nSun = (p) => <S {...p}><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" /></S>;
const nMoon = (p) => <S {...p}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.3 6.3 0 0 0 10.5 10.5z" /></S>;
const nStar = (p) => <S {...p}><path d="M12 3l2.6 5.6L20.5 9.4l-4.3 4 1 6-5.2-2.9L6.8 19.4l1-6-4.3-4 5.9-.8z" /></S>;
const nLeaf = (p) => <S {...p}><path d="M5 19c0-8 6-13 14-13 0 10-6 14-13 14M9 16c1.5-3.5 3.5-5.5 6.5-7" /></S>;
const nFlower = (p) => <S {...p}><circle cx="12" cy="12" r="2.4" /><path d="M12 9.6V5a2.3 2.3 0 1 1 0 0M14.4 12H19a2.3 2.3 0 1 0 0 0M12 14.4V19a2.3 2.3 0 1 1 0 0M9.6 12H5a2.3 2.3 0 1 0 0 0" /></S>;
const nTree = (p) => <S {...p}><path d="M12 3l5 7h-3l3 5H7l3-5H7z" /><path d="M12 15v5M9 20h6" /></S>;
const nCloud = (p) => <S {...p}><path d="M7 18a4 4 0 0 1-.5-7.97A5 5 0 0 1 16 9.5a3.5 3.5 0 0 1 1 6.9z" /></S>;
const nDrop = (p) => <S {...p}><path d="M12 3c3 4 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.5-6 5.5-10z" /></S>;
const nFlame = (p) => <S {...p}><path d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1.5.5-2.5 1.5-3.5C10 8.5 11 6 12 3z" /><path d="M12 14a2 2 0 0 0 2-2c0-1-1-2-2-3.5" /></S>;
const nMountain = (p) => <S {...p}><path d="M3 19l6-11 4 7 2-3 6 7z" /><path d="M9 8l2.2 4" /></S>;

/* ——— THEME: Symboles ——— */
const sHeart = (p) => <S {...p}><path d="M12 20s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 3.5C19 15.6 12 20 12 20z" /></S>;
const sKey = (p) => <S {...p}><circle cx="8" cy="8" r="4" /><path d="M11 11l8 8M16 16l2-2M18 18l2-2" /></S>;
const sBell = (p) => <S {...p}><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" /><path d="M10 20a2 2 0 0 0 4 0" /></S>;
const sAnchor = (p) => <S {...p}><circle cx="12" cy="5" r="2" /><path d="M12 7v13M6 11H4a8 8 0 0 0 16 0h-2M8 12l-2-1M16 12l2-1" /></S>;
const sCrown = (p) => <S {...p}><path d="M4 8l3.5 3L12 5l4.5 6L20 8l-1.5 10H5.5z" /><path d="M5.5 18h13" /></S>;
const sMusic = (p) => <S {...p}><path d="M9 18V6l10-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></S>;
const sGift = (p) => <S {...p}><rect x="4" y="9" width="16" height="11" rx="1.4" /><path d="M4 13h16M12 9v11" /><path d="M12 9S10.5 4.5 8.5 5.5 11 9 12 9zM12 9s1.5-4.5 3.5-3.5S13 9 12 9z" /></S>;
const sBolt = (p) => <S {...p}><path d="M13 2L4 14h6l-1 8 9-12h-6z" /></S>;
const sUmbrella = (p) => <S {...p}><path d="M12 4a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8z" /><path d="M12 4V2.5M12 12v6a2.5 2.5 0 0 0 5 0" /></S>;
const sDiamond = (p) => <S {...p}><path d="M6 3h12l3 5-9 13L3 8z" /><path d="M3 8h18M9 3l-3 5 6 13 6-13-3-5" /></S>;

/* ——— THEME: Formes (filled, color-coded) ——— */
const F = (color, node) => (p) => {
  const { size = 40 } = p;
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{ color }}>{node}</svg>;
};
const fCircle = F("#b3461e", <circle cx="12" cy="12" r="8" fill="currentColor" />);
const fSquare = F("#2f7d5b", <rect x="5" y="5" width="14" height="14" rx="2.5" fill="currentColor" />);
const fTriangle = F("#d99a17", <path d="M12 4l8 14H4z" fill="currentColor" />);
const fDiamondF = F("#3b6ea5", <path d="M12 3l8 9-8 9-8-9z" fill="currentColor" />);
const fHexagon = F("#8a4fb3", <path d="M7 4h10l5 8-5 8H7l-5-8z" fill="currentColor" />);
const fPent = F("#c0392b", <path d="M12 3l9 6.5-3.5 10.5h-11L3 9.5z" fill="currentColor" />);
const fStarF = F("#1f8a8a", <path d="M12 2l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 18l-6 3.1 1.3-6.7-5-4.6 6.8-.8z" fill="currentColor" />);
const fHeartF = F("#d44a6e", <path d="M12 21s-7.5-4.7-7.5-10.2A4 4 0 0 1 12 7.4a4 4 0 0 1 7.5 3.4C19.5 16.3 12 21 12 21z" fill="currentColor" />);
const fDronce = F("#5a8f2c", <path d="M12 3c3.2 4.4 5.5 7.2 5.5 10.4a5.5 5.5 0 0 1-11 0C6.5 10.2 8.8 7.4 12 3z" fill="currentColor" />);
const fCross = F("#444b8c", <path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z" fill="currentColor" />);

const THEMES = {
  nature: { label: "Nature", icons: [nSun, nMoon, nStar, nLeaf, nFlower, nTree, nCloud, nDrop, nFlame, nMountain] },
  symboles: { label: "Symboles", icons: [sHeart, sKey, sBell, sAnchor, sCrown, sMusic, sGift, sBolt, sUmbrella, sDiamond] },
  formes: { label: "Formes", icons: [fCircle, fSquare, fTriangle, fDiamondF, fHexagon, fPent, fStarF, fHeartF, fDronce, fCross] },
};

Object.assign(window, {
  THEMES,
  UiClock, UiBolt, UiLeaf, UiArrow, UiArrowL, UiRefresh, UiCheck, UiTrophy, UiGrid, UiTarget, UiBrain,
});
