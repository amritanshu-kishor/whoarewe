/* eslint-disable */
// Dock — Originkit

// Delivered by Originkit · stack: nextjs
"use client";

import * as React from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export type DockGlyph =
  | "home"
  | "search"
  | "folder"
  | "bookmark"
  | "user"
  | "mail"
  | "bell"
  | "heart"
  | "layers"
  | "compass"
  | "cpu"
  | "flask";

export interface DockItem {
  label: string;
  icon: DockGlyph;
  href?: string;
}

export interface DockColors {
  bar: string;
  border: string;
  icon: string;
  iconActive: string;
  dot: string;
  label: string;
  labelText: string;
  shadow: string;
}

export interface DockProps {
  items: DockItem[];
  activeIndex?: number;
  background?: string;
  font?: React.CSSProperties;
  scale?: number;
  magnify?: number;
  spread?: number;
  lift?: number;
  labels?: boolean;
  colors?: Partial<DockColors>;
  onChange?: (index: number) => void;
  style?: React.CSSProperties;
}

const DEFAULT_FONT: React.CSSProperties = {
  fontFamily: "var(--font-sans), Inter, sans-serif",
  fontWeight: 600,
  fontSize: 12,
  letterSpacing: "-0.005em",
  lineHeight: "1em",
};
const SYSTEM_SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

const DEFAULT_COLORS: DockColors = {
  bar: "rgba(255,255,255,0.07)",
  border: "rgba(255,255,255,0.1)",
  icon: "rgba(255,255,255,0.6)",
  iconActive: "#ffffff",
  dot: "#ffffff",
  label: "#f7f7f7",
  labelText: "#141413",
  shadow: "rgba(0,0,0,0.6)",
};

const ITEM = 40;
const GLYPH = 18;
const PAD = 6;
const GAP = 4;
const TIP_H = 26;
const TIP_GAP = 10;
const ROOM = TIP_H + TIP_GAP + 6;

const PATHS: Record<DockGlyph, React.ReactNode> = {
  home: (
    <>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  folder: (
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  ),
  bookmark: <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />,
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  mail: (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  bell: (
    <>
      <path d="M10.268 21a2 2 0 0 0 3.464 0" />
      <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
    </>
  ),
  heart: (
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  ),
  layers: (
    <>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </>
  ),
  cpu: (
    <>
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
    </>
  ),
  flask: (
    <>
      <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2" />
      <path d="M8.5 2h7" />
      <path d="M7 16h10" />
    </>
  ),
};

export function Dock(props: DockProps) {
  const {
    items,
    activeIndex,
    background = "transparent",
    font = DEFAULT_FONT,
    scale = 100,
    magnify = 1.32,
    spread = 2,
    lift = 7,
    labels = true,
    colors,
    onChange,
    style,
  } = props;
  const list = items && items.length ? items : [];
  const c = { ...DEFAULT_COLORS, ...colors };

  const [hover, setHover] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [internalActive, setInternalActive] = useState(0);
  const active = activeIndex ?? internalActive;
  const [still, setStill] = useState(false);
  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const expandTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => setStill(!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => setInternalActive((a) => Math.min(a, Math.max(0, list.length - 1))), [list.length]);
  useEffect(
    () => () => {
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
      if (expandTimer.current) clearTimeout(expandTimer.current);
    },
    []
  );

  const openDock = (immediate = false) => {
    if (collapseTimer.current) {
      clearTimeout(collapseTimer.current);
      collapseTimer.current = null;
    }
    if (immediate) {
      if (expandTimer.current) {
        clearTimeout(expandTimer.current);
        expandTimer.current = null;
      }
      setExpanded(true);
      return;
    }
    if (!expanded && !expandTimer.current) {
      expandTimer.current = setTimeout(() => {
        expandTimer.current = null;
        setExpanded(true);
      }, 140);
    }
  };

  const scheduleCollapse = () => {
    if (expandTimer.current) {
      clearTimeout(expandTimer.current);
      expandTimer.current = null;
    }
    if (collapseTimer.current) clearTimeout(collapseTimer.current);
    collapseTimer.current = setTimeout(() => {
      setExpanded(false);
      to(null);
    }, 280);
  };

  const activeItem = list[active] ?? list[0];

  const bar = useRef<HTMLElement | null>(null);
  const down = useRef(false);
  const hoverRef = useRef<number | null>(null);
  const chose = useRef(false);

  const at = (clientX: number) => {
    const els = bar.current?.querySelectorAll(".gdock-item");
    if (!els?.length) return null;
    let best = 0;
    let gap = Infinity;
    els.forEach((el, i) => {
      const b = el.getBoundingClientRect();
      const d = Math.abs(clientX - (b.left + b.width / 2));
      if (d < gap) {
        gap = d;
        best = i;
      }
    });
    return best;
  };

  const to = (i: number | null) => {
    hoverRef.current = i;
    setHover(i);
  };

  const choose = (i: number) => {
    setInternalActive(i);
    onChange?.(i);
  };

  const track = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" && !down.current) return;
    to(at(e.clientX));
  };

  const near = (i: number) => {
    const d = hover === null ? 99 : Math.abs(i - hover);
    return d > spread ? 0 : (1 + Math.cos((Math.PI * d) / (spread + 1))) / 2;
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background,
        ...style,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          padding: `${ROOM}px 12px 10px`,
          zoom: (scale ?? 100) / 100,
          fontFamily: SYSTEM_SANS,
          userSelect: "none",
          WebkitUserSelect: "none",
        }}
      >
        <style>{`
.gdock-item:focus-visible { outline: none; box-shadow: 0 0 0 2px ${c.iconActive}; }
.gdock-tip[data-ready] { transition: transform .3s cubic-bezier(.22,1,.36,1), width .3s cubic-bezier(.22,1,.36,1), opacity .2s ease; }
.gdock-shell { transition: max-width .55s cubic-bezier(.22,1,.36,1), padding .45s cubic-bezier(.22,1,.36,1), height .45s cubic-bezier(.22,1,.36,1), box-shadow .4s ease; }
@media (prefers-reduced-motion: reduce) { .gdock-tip[data-ready] { transition: opacity .15s ease; } .gdock-shell { transition: none; } }
`}</style>
        <nav
          aria-label="Section navigation dock"
          ref={bar}
          onMouseEnter={() => openDock(false)}
          onMouseLeave={() => {
            if (!down.current) scheduleCollapse();
          }}
          onFocus={() => openDock(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              scheduleCollapse();
            }
          }}
          onPointerDownCapture={(e) => {
            openDock(true);
            down.current = true;
            chose.current = false;
            to(at(e.clientX));
          }}
          onPointerMoveCapture={track}
          onPointerUpCapture={(e) => {
            if (down.current && e.pointerType !== "mouse") {
              const i = at(e.clientX);
              if (i !== null) {
                chose.current = true;
                choose(i);
                scheduleCollapse();
              }
            }
            down.current = false;
            if (e.pointerType !== "mouse") to(null);
          }}
          onPointerCancelCapture={() => {
            down.current = false;
            to(null);
          }}
          onPointerLeave={() => {
            if (!down.current) {
              to(null);
              scheduleCollapse();
            }
          }}
          className="gdock-shell"
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: expanded ? GAP : 0,
            padding: expanded ? PAD : "5px 14px",
            height: expanded ? ITEM + PAD * 2 : 36,
            maxWidth: expanded ? list.length * (ITEM + GAP) + PAD * 2 + 12 : 168,
            borderRadius: 9999,
            background: c.bar,
            border: `1px solid ${c.border}`,
            boxShadow: `0 10px 30px -12px ${c.shadow}, inset 0 1px 0 rgba(255,255,255,0.18)`,
            backdropFilter: "blur(22px) saturate(1.6)",
            WebkitBackdropFilter: "blur(22px) saturate(1.6)",
            touchAction: "pan-y",
          }}
        >
          {!expanded && activeItem ? (
            <button
              type="button"
              onClick={() => openDock(true)}
              aria-label={`Open navigation dock (${activeItem.label})`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                border: 0,
                padding: 0,
                margin: 0,
                background: "transparent",
                color: c.iconActive,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <svg
                width={14}
                height={14}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {PATHS[activeItem.icon] || PATHS.home}
              </svg>
              <span
                style={{
                  fontFamily: font.fontFamily ? `${font.fontFamily}, ${SYSTEM_SANS}` : SYSTEM_SANS,
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                }}
              >
                {activeItem.label}
              </span>
            </button>
          ) : (
            <>
              {list.map((item, i) => {
                const f = near(i);
                const grow = 1 + (magnify - 1) * f;
                const on = active === i;
                return (
                  <button
                    key={item.label + i}
                    type="button"
                    className="gdock-item"
                    aria-label={item.label}
                    aria-current={on ? "page" : undefined}
                    onClick={() => {
                      if (chose.current) return;
                      choose(i);
                    }}
                    onFocus={() => to(i)}
                    onBlur={() => to(null)}
                    onPointerDown={(e) => e.stopPropagation()}
                    style={{
                      position: "relative",
                      width: ITEM,
                      height: ITEM,
                      padding: 0,
                      border: 0,
                      borderRadius: ITEM / 2,
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      color: on || f > 0.5 ? c.iconActive : c.icon,
                      transition: "color .15s",
                    }}
                  >
                    <span
                      style={{
                        display: "block",
                        width: GLYPH,
                        height: GLYPH,
                        transform: `translateY(${(-lift * f).toFixed(2)}px) scale(${grow.toFixed(3)})`,
                        transformOrigin: "50% 100%",
                        transition: still ? "none" : "transform .24s cubic-bezier(.22,1,.36,1)",
                      }}
                    >
                      <svg
                        width={GLYPH}
                        height={GLYPH}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        {PATHS[item.icon] || PATHS.home}
                      </svg>
                    </span>
                    <span
                      aria-hidden
                      style={{
                        position: "absolute",
                        left: "50%",
                        bottom: 3,
                        width: 4,
                        height: 4,
                        marginLeft: -2,
                        borderRadius: 2,
                        background: c.dot,
                        opacity: on ? 1 : 0,
                        transform: `scale(${on ? 1 : 0.4})`,
                        transition: "opacity .2s, transform .2s",
                      }}
                    />
                  </button>
                );
              })}
              {labels && (
                <DockTip
                  bar={bar}
                  at={hover}
                  words={list.map((x) => x.label)}
                  fill={c.label}
                  ink={c.labelText}
                  font={{ ...DEFAULT_FONT, ...font }}
                />
              )}
            </>
          )}
        </nav>
      </div>
    </div>
  );
}

function DockTip(props: {
  bar: React.RefObject<HTMLElement | null>;
  at: number | null;
  words: string[];
  fill: string;
  ink: string;
  font: React.CSSProperties;
}) {
  const { bar, at, words, fill, ink, font } = props;
  const fontKey = JSON.stringify(font);
  const [last, setLast] = useState(0);
  const [place, setPlace] = useState<{ x: number; w: number } | null>(null);
  const word = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  if (at !== null && at !== last) setLast(at);
  const label = words[last] ?? "";

  useLayoutEffect(() => {
    const nav = bar.current;
    const item = nav?.querySelectorAll<HTMLElement>(".gdock-item")[last];
    const text = word.current;
    if (!nav || !item || !text) return;
    const measure = () => {
      const w = Math.ceil(text.scrollWidth) + 22;
      setPlace({ x: item.offsetLeft + item.offsetWidth / 2 - w / 2, w });
    };
    measure();
    const fonts = text.ownerDocument.fonts;
    fonts?.addEventListener?.("loadingdone", measure);
    return () => fonts?.removeEventListener?.("loadingdone", measure);
  }, [last, bar, label, fontKey]);

  useLayoutEffect(() => {
    if (!place || ready) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [place, ready]);

  const on = at !== null && !!place;
  return (
    <span
      className="gdock-tip"
      aria-hidden="true"
      data-ready={ready || undefined}
      style={{
        position: "absolute",
        left: 0,
        bottom: `calc(100% + ${TIP_GAP + 1}px)`,
        height: TIP_H,
        width: place?.w,
        transform: place ? `translateX(${place.x}px)` : undefined,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: TIP_H / 2,
        background: fill,
        color: ink,
        fontFamily: font.fontFamily ? `${font.fontFamily}, ${SYSTEM_SANS}` : SYSTEM_SANS,
        fontWeight: font.fontWeight,
        fontStyle: font.fontStyle,
        fontSize: font.fontSize,
        letterSpacing: font.letterSpacing,
        lineHeight: font.lineHeight,
        whiteSpace: "nowrap",
        opacity: on ? 1 : 0,
        pointerEvents: "none",
      }}
    >
      <span ref={word}>{label}</span>
    </span>
  );
}

export default Dock;
