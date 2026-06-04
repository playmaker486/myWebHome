import { useMemo, useState } from "react";
import {
  ArrowRight,
  Books,
  CalendarBlank,
  CaretDown,
  Check,
  Code,
  DotsSixVertical,
  GearSix,
  Heart,
  House,
  Leaf,
  LinkSimple,
  MagicWand,
  MusicNotes,
  NotePencil,
  Palette,
  Pause,
  Play,
  Plus,
  Sparkle,
  Timer,
  Wrench,
  X,
} from "@phosphor-icons/react";

const themes = [
  {
    id: "sakura",
    name: "Sakura",
    note: "Warm & soft",
    swatch: "#ff7772",
    accent: "#ff6f67",
  },
  {
    id: "mint",
    name: "Mint",
    note: "Fresh & calm",
    swatch: "#77d8a1",
    accent: "#1f9f6c",
  },
  {
    id: "sky",
    name: "Sky",
    note: "Clean & airy",
    swatch: "#78bdf5",
    accent: "#2684d9",
  },
  {
    id: "lemon",
    name: "Lemon",
    note: "Bright & cozy",
    swatch: "#ffd866",
    accent: "#d99500",
  },
  {
    id: "ink",
    name: "Ink",
    note: "Minimal & sharp",
    swatch: "#202838",
    accent: "#202838",
  },
];

const navItems = [
  ["Journal", NotePencil],
  ["Tools", Wrench],
  ["Library", Books],
  ["Garden", Leaf],
  ["About", House],
];

const tools = [
  ["Focus Timer", "Pomodoro timer", Timer],
  ["Daily Planner", "Plan your day", CalendarBlank],
  ["Habit Tracker", "Build consistency", Sparkle],
  ["Note Hub", "Capture ideas", NotePencil],
  ["Code Playground", "Try snippets", Code],
];

const notes = [
  {
    tag: "Life",
    title: "Lessons from a slow morning",
    body: "Why slowing down helps me think, create, and appreciate the little things.",
    date: "May 18",
    tone: "coral",
  },
  {
    tag: "Dev",
    title: "Building with purpose",
    body: "Notes on writing code that's useful, readable, and kind to your future self.",
    date: "May 15",
    tone: "mint",
  },
  {
    tag: "Thoughts",
    title: "On motivation and momentum",
    body: "A gentle reminder that small steps still move you forward.",
    date: "May 12",
    tone: "sky",
  },
];

const links = [
  ["Design Inspiration", "Beautiful websites & layouts"],
  ["Indie Makers", "Stories from indie hackers"],
  ["Study With Me", "Focus playlists & ambience"],
  ["Zen Habits", "Simplicity, habits, and peace"],
];

const boardItems = [
  "Write journal entry",
  "Work on side project",
  "Read 20 pages",
  "Evening walk",
];

function App() {
  const [theme, setTheme] = useState("sakura");
  const [styleOpen, setStyleOpen] = useState(() => {
    if (typeof window === "undefined") {
      return true;
    }
    return window.innerWidth >= 900;
  });
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [checked, setChecked] = useState([true, false, false, false]);
  const [activeNav, setActiveNav] = useState("Journal");

  const activeTheme = useMemo(
    () => themes.find((item) => item.id === theme) ?? themes[0],
    [theme],
  );

  return (
    <main className="site-shell" data-theme={theme}>
      <header className="topbar">
        <a className="brand" href="#hero" aria-label="Hana's Corner home">
          <span className="brand-mark">
            <Sparkle size={26} weight="duotone" />
          </span>
          <span>
            <strong>Hana's Corner</strong>
            <small>notes, tools & little joys</small>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {navItems.map(([label, Icon]) => (
            <button
              className={activeNav === label ? "nav-item active" : "nav-item"}
              key={label}
              onClick={() => setActiveNav(label)}
            >
              <Icon size={19} weight="regular" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <button
            className="outline-button"
            onClick={() => {
              setStyleOpen(false);
              setCustomizeOpen(true);
            }}
          >
            <MagicWand size={18} />
            Customize layout
          </button>
          <div className="style-wrap">
            <button
              className="style-button"
              onClick={() => setStyleOpen((value) => !value)}
              aria-expanded={styleOpen}
            >
              <Palette size={20} weight="duotone" />
              Style
              <CaretDown size={16} className={styleOpen ? "rotated" : ""} />
            </button>
            {styleOpen && (
              <section className="style-panel" aria-label="Theme switcher">
                {themes.map((item) => (
                  <button
                    className={theme === item.id ? "theme-option selected" : "theme-option"}
                    key={item.id}
                    onClick={() => setTheme(item.id)}
                    style={{ "--swatch": item.swatch }}
                  >
                    <span className="theme-swatch" />
                    <span>
                      <strong>{item.name}</strong>
                      <small>{item.note}</small>
                    </span>
                    {theme === item.id && <Check size={18} weight="bold" />}
                  </button>
                ))}
                <button className="theme-link">
                  View all themes
                  <ArrowRight size={15} />
                </button>
              </section>
            )}
          </div>
        </div>
      </header>

      <section className="hero" id="hero">
        <div className="hero-copy">
          <span className="kicker">Konnichiwa.</span>
          <h1>Welcome to my corner of the internet.</h1>
          <p className="tagline">Stay curious, be kind.</p>
        </div>
        <div className="bio-card">
          <p>
            I'm Hana, a developer, daydreamer, and eternal student. This is my
            space to journal thoughts, build useful tools, curate favorites, and
            grow a life I love.
          </p>
          <ul>
            <li>Kyoto, Japan</li>
            <li>Matcha enthusiast</li>
            <li>City pop & lo-fi beats</li>
          </ul>
        </div>
        <div className="hero-art" aria-label="Anime desk illustration">
          <img src="/assets/hana-hero.png" alt="" />
        </div>
      </section>

      <section className="tool-strip" aria-label="Featured tools">
        <div className="section-heading compact">
          <Wrench size={25} weight="duotone" />
          <span>
            <strong>Featured Tools</strong>
            <small>Handy things I use and build.</small>
          </span>
          <a href="#tools">View all <ArrowRight size={14} /></a>
        </div>
        <div className="tool-list" id="tools">
          {tools.map(([title, caption, Icon], index) => (
            <button className="tool-pill" key={title} style={{ "--delay": `${index * 70}ms` }}>
              <span className="tool-icon"><Icon size={23} weight="duotone" /></span>
              <span>
                <strong>{title}</strong>
                <small>{caption}</small>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="content-grid">
        <section className="notes-panel panel">
          <div className="section-heading">
            <NotePencil size={23} weight="duotone" />
            <h2>Latest Notes</h2>
            <a href="#notes">View all <ArrowRight size={14} /></a>
          </div>
          <div className="notes-list" id="notes">
            {notes.map((note) => (
              <article className="note-row" key={note.title}>
                <div className={`note-thumb ${note.tone}`}>
                  <NotePencil size={24} weight="duotone" />
                </div>
                <div>
                  <span className={`note-tag ${note.tone}`}>{note.tag}</span>
                  <h3>{note.title}</h3>
                  <p>{note.body}</p>
                </div>
                <time>{note.date}</time>
              </article>
            ))}
          </div>
        </section>

        <section className="middle-panel">
          <section className="panel link-panel">
            <div className="section-heading">
              <LinkSimple size={22} weight="duotone" />
              <h2>Curated Links</h2>
              <a href="#links">View all <ArrowRight size={14} /></a>
            </div>
            <div className="link-list" id="links">
              {links.map(([title, caption], index) => (
                <button className="link-row" key={title}>
                  <span>{index + 1}</span>
                  <strong>{title}</strong>
                  <small>{caption}</small>
                </button>
              ))}
            </div>
          </section>

          <section className="panel board-panel">
            <div className="section-heading">
              <CalendarBlank size={22} weight="duotone" />
              <h2>Daily Board</h2>
              <button
                className="text-button"
                onClick={() => {
                  setStyleOpen(false);
                  setCustomizeOpen(true);
                }}
              >
                Edit board
              </button>
            </div>
            <div className="paper-note">
              <strong>Today's Focus</strong>
              {boardItems.map((item, index) => (
                <label className="check-row" key={item}>
                  <input
                    type="checkbox"
                    checked={checked[index]}
                    onChange={() =>
                      setChecked((items) =>
                        items.map((value, itemIndex) =>
                          itemIndex === index ? !value : value,
                        ),
                      )
                    }
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </section>
        </section>

        <aside className="side-panel panel">
          <SideBlock title="Currently Reading" action="View all">
            <div className="reading-card">
              <div className="book-cover">3B</div>
              <div>
                <strong>The Three-Body Problem</strong>
                <small>Cixin Liu</small>
                <div className="progress"><span style={{ width: "60%" }} /></div>
                <small>60 percent</small>
              </div>
            </div>
          </SideBlock>

          <SideBlock title="Now Playing" action="View all">
            <div className="music-card">
              <div className="album-art">
                <MusicNotes size={28} weight="duotone" />
              </div>
              <div>
                <strong>Plastic Love</strong>
                <small>Mariya Takeuchi</small>
                <div className="player">
                  <button aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>
                    {playing ? <Pause size={18} weight="fill" /> : <Play size={18} weight="fill" />}
                  </button>
                  <span className={playing ? "equalizer playing" : "equalizer"}>
                    <i /><i /><i />
                  </span>
                  <Heart size={19} />
                </div>
              </div>
            </div>
          </SideBlock>

          <SideBlock title="Watchlist Picks" action="View all">
            <div className="watch-card">
              <div className="watch-art" />
              <div>
                <strong>Frieren: Beyond Journey's End</strong>
                <small>Episode 12</small>
                <div className="dots"><span /><span /><span /><span /><i /><i /></div>
              </div>
            </div>
          </SideBlock>
        </aside>
      </section>

      <footer className="quote-strip">
        <span>"</span>
        <p>Collect moments, not things.</p>
      </footer>

      {customizeOpen && (
        <aside className="drawer" aria-label="Customize layout panel">
          <button className="drawer-close" onClick={() => setCustomizeOpen(false)}>
            <X size={18} />
          </button>
          <div>
            <span className="kicker">Layout mode</span>
            <h2>Shape your corner</h2>
            <p>Reorder sections, tune density, and save a UI style for different moods.</p>
          </div>
          <div className="drawer-section">
            <strong>Active style</strong>
            <div className="active-style" style={{ "--swatch": activeTheme.swatch }}>
              <span className="theme-swatch" />
              <span>
                <b>{activeTheme.name}</b>
                <small>{activeTheme.note}</small>
              </span>
            </div>
          </div>
          <div className="drawer-section">
            <strong>Columns</strong>
            {["Hero intro", "Featured tools", "Latest notes", "Curated links", "Daily board"].map(
              (item) => (
                <button className="reorder-row" key={item}>
                  <DotsSixVertical size={18} />
                  {item}
                  <GearSix size={17} />
                </button>
              ),
            )}
          </div>
          <button className="primary-button" onClick={() => setCustomizeOpen(false)}>
            <Plus size={18} />
            Save layout
          </button>
        </aside>
      )}
    </main>
  );
}

function SideBlock({ title, action, children }) {
  return (
    <section className="side-block">
      <div className="side-title">
        <h2>{title}</h2>
        <button>{action} <ArrowRight size={13} /></button>
      </div>
      {children}
    </section>
  );
}

export { App };
