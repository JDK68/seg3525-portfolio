// icons.jsx — line icons for the clinic (stroke style, 1.6 weight)
const Ic = (p) => {
  const { d, size = 22, fill = "none", children, vb = 24, ...rest } = p;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${vb} ${vb}`} fill={fill}
         stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
         strokeLinejoin="round" {...rest}>
      {d ? <path d={d} /> : children}
    </svg>
  );
};

const IconTooth = (p) => (
  <Ic {...p} d="M12 5.5c-1.6-1.6-4-2.2-5.6-1C4.8 5.7 4.3 8 5 10.6c.4 1.5.4 2.3.6 3.8.2 1.7.5 4.2 1.4 5.3.9 1 1.7.2 2-1.3.3-1.6.4-3.1 1-3.1s.7 1.5 1 3.1c.3 1.5 1.1 2.3 2 1.3.9-1.1 1.2-3.6 1.4-5.3.2-1.5.2-2.3.6-3.8.7-2.6.2-4.9-1.4-6.1-1.6-1.2-4-.6-5.6 1z" />
);
const IconSparkle = (p) => (
  <Ic {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" /></Ic>
);
const IconRoot = (p) => (
  <Ic {...p}><path d="M12 4c-2 0-3.5 1.2-3.5 3 0 1 .4 1.7.4 2.8L8 18c-.1 1 .2 2 .9 2 .6 0 .8-.8 1-1.8l.7-3.4c.1-.6.2-1 .4-1s.3.4.4 1l.7 3.4c.2 1 .4 1.8 1 1.8.7 0 1-.9.9-2l-.9-8.2c0-1.1.4-1.8.4-2.8 0-1.8-1.5-3-3.5-3z" /><path d="M9 7.5c1.5-1 4.5-1 6 0" /></Ic>
);
const IconShield = (p) => (
  <Ic {...p}><path d="M12 3l7 3v5c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6z" /><path d="M9 12l2 2 4-4" /></Ic>
);
const IconCrown = (p) => (
  <Ic {...p}><path d="M4 8l3 3 5-6 5 6 3-3-1.5 10H5.5z" /><path d="M5 21h14" /></Ic>
);
const IconAlert = (p) => (
  <Ic {...p}><path d="M10.3 4.3 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z" /><path d="M12 9v4" /><path d="M12 16.5v.5" /></Ic>
);
const IconCalendar = (p) => (
  <Ic {...p}><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 9.5h17" /><path d="M8 3v4M16 3v4" /></Ic>
);
const IconClock = (p) => (
  <Ic {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Ic>
);
const IconPin = (p) => (
  <Ic {...p}><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" /><circle cx="12" cy="10" r="2.6" /></Ic>
);
const IconPhone = (p) => (
  <Ic {...p}><path d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z" /></Ic>
);
const IconMail = (p) => (
  <Ic {...p}><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="M4 7l8 6 8-6" /></Ic>
);
const IconUser = (p) => (
  <Ic {...p}><circle cx="12" cy="8" r="3.6" /><path d="M5 20c0-3.5 3.1-5.5 7-5.5s7 2 7 5.5" /></Ic>
);
const IconCheck = (p) => (
  <Ic {...p}><path d="M5 12.5l4.2 4.2L19 7" /></Ic>
);
const IconArrow = (p) => (
  <Ic {...p}><path d="M5 12h13M13 6l6 6-6 6" /></Ic>
);
const IconArrowL = (p) => (
  <Ic {...p}><path d="M19 12H6M11 6l-6 6 6 6" /></Ic>
);
const IconHeart = (p) => (
  <Ic {...p}><path d="M12 20s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 3.5C19 15.6 12 20 12 20z" /></Ic>
);
const IconLeaf = (p) => (
  <Ic {...p}><path d="M5 18c0-7 5-12 14-12 0 9-5 14-12 14-1 0-2-.2-2-.2z" /><path d="M9 17c2-4 4-6 7-7.5" /></Ic>
);

Object.assign(window, {
  IconTooth, IconSparkle, IconRoot, IconShield, IconCrown, IconAlert,
  IconCalendar, IconClock, IconPin, IconPhone, IconMail, IconUser,
  IconCheck, IconArrow, IconArrowL, IconHeart, IconLeaf,
});
