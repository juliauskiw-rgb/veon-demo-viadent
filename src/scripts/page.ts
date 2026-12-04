// Page interactions. Everything works on real data; with scripting off the content is already visible.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- time in Kyiv ---------- */
interface KyivNow { day: number; minutes: number; }
function kyivNow(): KyivNow {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Kyiv", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return { day: days.indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const OPEN = 8 * 60;
const SCALE_END = 20 * 60;
function closeFor(day: number): number | null {
  if (day >= 1 && day <= 5) return 20 * 60;
  if (day === 6) return 14 * 60;
  return null;
}
const dayNamesAcc = ["у неділю", "у понеділок", "у вівторок", "у середу", "у четвер", "у п’ятницю", "у суботу"];
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

function statusText(now: KyivNow): { text: string; open: boolean } {
  const close = closeFor(now.day);
  if (close !== null && now.minutes >= OPEN && now.minutes < close) return { text: `Відчинено до ${fmt(close)}`, open: true };
  if (close !== null && now.minutes < OPEN) return { text: "Зачинено, відчинимо сьогодні о 08:00", open: false };
  // find the next opening day
  for (let i = 1; i <= 7; i++) {
    const d = (now.day + i) % 7;
    if (closeFor(d) !== null) {
      return { text: i === 1 ? "Зачинено, відчинимо завтра о 08:00" : `Зачинено, відчинимо ${dayNamesAcc[d]} о 08:00`, open: false };
    }
  }
  return { text: "", open: false };
}

function initToday() {
  const now = kyivNow();
  if (now.day < 0) return;
  const status = statusText(now);
  const close = closeFor(now.day);
  const span = SCALE_END - OPEN;
  const openShare = close === null ? 0 : (close - OPEN) / span;
  const p = Math.min(Math.max((now.minutes - OPEN) / span, 0), 1);

  document.querySelectorAll<HTMLElement>("[data-today]").forEach((root) => {
    const state = root.querySelector<HTMLElement>("[data-today-state]");
    if (state && status.text) { state.textContent = status.text; state.classList.toggle("is-open", status.open); }
    root.style.setProperty("--open", String(openShare));
    const marker = root.querySelector<HTMLElement>("[data-today-now]");
    const inScale = now.minutes >= OPEN && now.minutes <= SCALE_END && close !== null;
    const apply = () => {
      root.style.setProperty("--past", String(Math.min(p, Math.max(openShare, 0))));
      root.style.setProperty("--now", p.toFixed(4));
    };
    if (marker) marker.hidden = !inScale;
    if (reduceMotion) apply();
    else requestAnimationFrame(() => requestAnimationFrame(apply));
  });

  // contacts: highlight today's row
  document.querySelectorAll<HTMLTableRowElement>("[data-hours-days]").forEach((row) => {
    const days = (row.dataset.hoursDays ?? "").split(",").map(Number);
    if (days.includes(now.day)) { row.classList.add("is-today"); row.setAttribute("aria-current", "date"); }
  });
}

/* ---------- mobile menu ---------- */
function initMenu() {
  const btn = document.querySelector<HTMLButtonElement>("[data-menu-btn]");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;
  const set = (open: boolean) => {
    btn.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a[href^='#']")) set(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
  });
  document.addEventListener("click", (e) => {
    const t = e.target as Node;
    if (btn.getAttribute("aria-expanded") === "true" && !menu.contains(t) && !btn.contains(t)) set(false);
  });
  window.matchMedia("(min-width: 1180px)").addEventListener("change", (m) => { if (m.matches) set(false); });
}

/* ---------- bottom action bar (phones), after the first screen ---------- */
function initActionBar() {
  const bar = document.querySelector<HTMLElement>("[data-action-bar]");
  const hero = document.getElementById("hero");
  if (!bar || !hero || !("IntersectionObserver" in window)) { bar?.classList.add("is-shown"); return; }
  const io = new IntersectionObserver(([entry]) => {
    const past = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    bar.classList.toggle("is-shown", past);
  }, { threshold: 0 });
  io.observe(hero);
}

/* ---------- sleep: child / adult ---------- */
function initSeg() {
  document.querySelectorAll<HTMLElement>("[data-seg]").forEach((seg) => {
    const scope = seg.closest<HTMLElement>("[data-seg-scope]");
    const buttons = seg.querySelectorAll<HTMLButtonElement>("button[data-target]");
    buttons.forEach((b) => b.addEventListener("click", () => {
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      scope?.querySelectorAll<HTMLElement>("[data-panel]").forEach((p) => {
        const active = p.dataset.panel === b.dataset.target;
        p.dataset.active = String(active);
        p.toggleAttribute("inert", !active);
        p.setAttribute("aria-hidden", String(!active));
      });
    }));
  });
}

/* ---------- prices: tabs (WAI-ARIA tabs, arrow keys) ---------- */
function initTabs() {
  document.querySelectorAll<HTMLElement>("[role='tablist']").forEach((list) => {
    const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>("[role='tab']"));
    const select = (tab: HTMLButtonElement, focus = false) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
        if (panel) { panel.dataset.active = String(on); panel.toggleAttribute("inert", !on); panel.hidden = false; }
      });
      if (focus) { tab.focus(); tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" }); }
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        let n = -1;
        if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
        if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") n = 0;
        if (e.key === "End") n = tabs.length - 1;
        if (n >= 0) { e.preventDefault(); select(tabs[n], true); }
      });
    });
  });
}

/* ---------- doctors: filter ---------- */
function initFilter() {
  const chips = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
  const cards = document.querySelectorAll<HTMLElement>("[data-groups]");
  const live = document.querySelector<HTMLElement>("[data-filter-live]");
  chips.forEach((chip) => chip.addEventListener("click", () => {
    const f = chip.dataset.filter ?? "all";
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    let shown = 0;
    cards.forEach((card) => {
      const match = f === "all" || (card.dataset.groups ?? "").split(" ").includes(f);
      if (match) {
        shown++;
        if (card.hidden) {
          card.hidden = false;
          if (!reduceMotion) {
            card.classList.add("is-entering");
            requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove("is-entering")));
          }
        }
      } else card.hidden = true;
    });
    if (live) live.textContent = `Показано лікарів: ${shown}`;
  }));

  // Links like <a href="#doctors" data-filter-link="kids"> (from #sleep) turn the filter on before the
  // anchor jump. Without scripting the link is a plain anchor to the full grid.
  document.querySelectorAll<HTMLAnchorElement>("a[data-filter-link]").forEach((link) => {
    link.addEventListener("click", () => {
      const chip = Array.from(chips).find((c) => c.dataset.filter === link.dataset.filterLink);
      if (chip && chip.getAttribute("aria-pressed") !== "true") chip.click();
    });
  });
}

/* ---------- sample form: honest, never sends ---------- */
function initForm() {
  document.querySelectorAll<HTMLFormElement>("form[data-sample]").forEach((form) => {
    form.addEventListener("submit", (e) => e.preventDefault());
  });
}

initToday();
initMenu();
initActionBar();
initSeg();
initTabs();
initFilter();
initForm();
