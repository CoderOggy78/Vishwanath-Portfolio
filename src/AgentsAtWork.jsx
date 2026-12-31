import React, { useEffect, useRef, useState, useCallback } from 'react';
import styles from './AgentsAtWork.module.css';
import { routes } from './routes';
import { communityLogo, contestLogo, organizationLogo, techLogo } from './logos';
import { articles, featuredArticle } from './articles';
import TravelMap from './TravelMap';
import {
  careerHighlights, community, contests, credentials, currentRoles, education, engineering, languages,
  homeMoments, icpcId, links, projects, recognition, research, tech,
} from './portfolio';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

// Named cursors for the page build animation.
const AGENTS = [
  { name: 'Conductor', c: '#111111', on: '#ffffff' },
  { name: 'Lens', c: '#2f55ff', on: '#ffffff' },
  { name: 'Proof', c: '#ef3b2d', on: '#ffffff' },
  { name: 'Frame', c: '#ffc81a', on: '#111111' },
  { name: 'Catalyst', c: '#2f55ff', on: '#ffffff' },
  { name: 'Horizon', c: '#2f55ff', on: '#ffffff' },
  { name: 'Type', c: '#ffc81a', on: '#111111' },
  { name: 'Forge', c: '#111111', on: '#ffffff' },
  { name: 'Pixel', c: '#2f55ff', on: '#ffffff' },
  { name: 'Atlas', c: '#ef3b2d', on: '#ffffff' },
  { name: 'Relay', c: '#ffc81a', on: '#111111' },
  { name: 'Check', c: '#111111', on: '#ffffff' }
];

export default function AgentsAtWork({ route }) {
  const isHome = route?.path === '/';
  const pageRef = useRef(null);
  const layerRef = useRef(null);

  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [isPlaying, setIsPlaying] = useState(() => Boolean(route) && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches);

  const runIdRef = useRef(0);
  const startTimeRef = useRef(performance.now());

  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: 'instant' });
  }, []);

  const getElapsed = useCallback(() => {
    const sec = (performance.now() - startTimeRef.current) / 1000;
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = (sec % 60).toFixed(1).padStart(4, '0');
    return `${m}:${s}`;
  }, []);

  const pushLog = useCallback((agent, text) => {
    setLogs(prev => [
      { t: getElapsed(), name: agent.name, c: agent.c, on: agent.on, text },
      ...prev.slice(0, 40)
    ]);
  }, [getElapsed]);

  const easeInOutCubic = useCallback(e => (e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2), []);

  useEffect(() => {
    const page = pageRef.current;
    const layer = layerRef.current;
    if (!isPlaying || !page || !layer) return;

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const blocks = [...page.querySelectorAll('[data-block]')];
    const totalCount = blocks.length;
    blocks.forEach(block => {
      delete block.dataset.state;
      delete block.dataset.flash;
    });
    setLogs([]);
    setProgress({ done: 0, total: totalCount });

    if (reducedMotion) {
      blocks.forEach(b => { b.dataset.state = 'done'; });
      page.querySelectorAll('[data-tally]').forEach(t => { t.textContent = t.dataset.tally; });
      setProgress({ done: totalCount, total: totalCount });
      setIsPlaying(false);
      return;
    }

    // 1. Create the 12 Cursors
    layer.innerHTML = '';
    const cursors = AGENTS.map((a, i) => {
      const el = document.createElement('div');
      el.className = styles.cursor;
      el.style.setProperty('--c', a.c);
      el.style.setProperty('--on', a.on);
      el.innerHTML = `
        <svg viewBox="0 0 16 20" aria-hidden="true">
          <path d="M1 1 L1 15.5 L4.9 11.9 L7.6 18.2 L10.2 17.1 L7.6 11 L13 11 Z"/>
        </svg>
        <span>${a.name}</span>
      `;
      layer.appendChild(el);

      const angle = (i / AGENTS.length) * Math.PI * 2;
      const initX = innerWidth / 2 + Math.cos(angle) * (innerWidth * 0.35);
      const initY = scrollY + innerHeight / 2 + Math.sin(angle) * (innerHeight * 0.35);

      return {
        ...a,
        el,
        x: initX,
        y: initY,
        ox: Math.cos(angle) * (80 + (i % 3) * 35),
        oy: Math.sin(angle) * (50 + (i % 2) * 25),
        ph: i * 1.7,
        busy: false,
        tw: null
      };
    });

    let animId = null;
    let focusCenter = { x: innerWidth / 2, y: scrollY + innerHeight * 0.45 };

    // Single requestAnimationFrame loop
    const onTick = (now) => {
      for (const cur of cursors) {
        if (cur.tw) {
          const tw = cur.tw;
          const prog = Math.min(1, (now - tw.t0) / tw.dur);
          const eased = easeInOutCubic(prog);

          const dx = tw.tx - tw.fx;
          const dy = tw.ty - tw.fy;
          const dist = Math.hypot(dx, dy) || 1;
          const bow = Math.sin(Math.PI * eased) * tw.bow;

          cur.x = tw.fx + dx * eased - (dy / dist) * bow;
          cur.y = tw.fy + dy * eased + (dx / dist) * bow;

          if (tw.onUpdate) tw.onUpdate(cur.x, cur.y);

          if (prog >= 1) {
            cur.tw = null;
            if (tw.done) tw.done();
          }
        } else if (!cur.busy) {
          const tx = focusCenter.x + cur.ox + 14 * Math.sin(now / 900 + cur.ph);
          const ty = focusCenter.y + cur.oy + 10 * Math.cos(now / 1100 + cur.ph);
          cur.x += (tx - cur.x) * 0.05;
          cur.y += (ty - cur.y) * 0.05;
        }

        cur.el.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
      }

      animId = requestAnimationFrame(onTick);
    };

    animId = requestAnimationFrame(onTick);

    const tween = (cur, tx, ty, dur = null, onUpdate = null) => {
      return new Promise(resolve => {
        const dist = Math.hypot(tx - cur.x, ty - cur.y);
        cur.tw = {
          fx: cur.x,
          fy: cur.y,
          tx,
          ty,
          t0: performance.now(),
          dur: dur || Math.min(520, Math.max(180, 140 + 0.25 * dist)),
          bow: 0.05 * dist * (Math.random() < 0.5 ? -1 : 1),
          onUpdate,
          done: resolve
        };
      });
    };

    const wait = ms => new Promise(r => setTimeout(r, ms));

    // Headline typing in overlay without reflow
    const typeInOverlay = async (block, cur, currentRun) => {
      const typeContainer = block.querySelector('[data-type]');
      if (!typeContainer) return;

      const fullText = typeContainer.dataset.originalText || typeContainer.textContent.trim();
      typeContainer.dataset.originalText = fullText;
      typeContainer.dataset.typing = 'true';

      const typingWrap = document.createElement('span');
      typingWrap.className = styles.typing;
      const textNode = document.createTextNode('');
      const caret = document.createElement('i');
      caret.className = styles.caret;
      caret.style.setProperty('--c', cur.c);

      typingWrap.appendChild(textNode);
      typingWrap.appendChild(caret);
      typeContainer.appendChild(typingWrap);

      for (let i = 1; i <= fullText.length; i++) {
        if (runIdRef.current !== currentRun) break;
        textNode.data = fullText.slice(0, i);

        if (i % 4 === 0 || i === fullText.length) {
          const cRect = caret.getBoundingClientRect();
          tween(cur, cRect.left + scrollX + 6, cRect.top + scrollY + cRect.height * 0.75, 60);
        }

        await wait(fullText[i - 1] === ' ' ? 14 : 8 + 10 * Math.random());
      }

      await wait(100);
      delete typeContainer.dataset.typing;
      typingWrap.remove();
    };

    // Tally counter animation
    const rollTally = (tEl, currentRun) => {
      const raw = tEl.dataset.tally || '';
      const match = raw.match(/^([\d,]+(?:\.(\d+))?)(.*)$/);
      if (!match) return;
      const [, number, decimals, suffix] = match;
      const target = Number(number.replaceAll(',', ''));
      const precision = decimals?.length ?? 0;
      const format = new Intl.NumberFormat('en-US', {
        useGrouping: number.includes(','),
        minimumFractionDigits: precision,
        maximumFractionDigits: precision,
      });
      const t0 = performance.now();

      const step = (now) => {
        if (runIdRef.current !== currentRun) return;
        const p = Math.min(1, (now - t0) / 900);
        const eased = 1 - Math.pow(1 - p, 3);
        tEl.textContent = format.format(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else tEl.textContent = raw;
      };
      requestAnimationFrame(step);
    };

    // Build block: mark -> rough -> done
    const buildBlock = async (block, cur, currentRun) => {
      if (runIdRef.current !== currentRun || block.dataset.state === 'done') return;

      cur.busy = true;

      const rect = block.getBoundingClientRect();
      const pRect = page.getBoundingClientRect();
      const bx = rect.left - pRect.left;
      const by = rect.top - pRect.top;
      const bw = rect.width;
      const bh = rect.height;

      // 1. Move to top-left
      await tween(cur, bx, by, Math.min(380, Math.max(160, 120 + 0.22 * Math.hypot(cur.x - (bx), cur.y - (by)))));
      if (runIdRef.current !== currentRun) return;

      // 2. Mark state: drag marquee with W x H
      block.dataset.state = 'mark';
      const mark = document.createElement('div');
      mark.className = styles.mark;
      mark.style.cssText = `left: ${bx}px; top: ${by}px; width: 0; height: 0;`;
      const dim = document.createElement('b');
      mark.appendChild(dim);
      layer.appendChild(mark);

      await tween(cur, bx + bw, by + bh, Math.min(400, 160 + (bw + bh) * 0.12), (cx, cy) => {
        const w = Math.max(0, cx - (bx));
        const h = Math.max(0, cy - (by));
        mark.style.width = `${w}px`;
        mark.style.height = `${h}px`;
        dim.textContent = `${Math.round(w)} x ${Math.round(h)}`;
      });

      if (runIdRef.current !== currentRun) { mark.remove(); return; }

      // 3. Rough state: outline, handles, skeleton gradient, dark tooltip with JSX
      mark.dataset.set = '';
      mark.style.width = `${bw}px`;
      mark.style.height = `${bh}px`;
      dim.textContent = `${Math.round(bw)} x ${Math.round(bh)}`;
      block.dataset.state = 'rough';

      let tip = null;
      if (block.dataset.code) {
        tip = document.createElement('div');
        tip.className = styles.tip;
        tip.textContent = block.dataset.code;
        tip.style.cssText = `left: ${Math.min(bx + bw - 40, innerWidth - 300)}px; top: ${by + Math.min(bh - 10, 26)}px;`;
        layer.appendChild(tip);
      }

      await tween(cur, bx + bw * (0.55 + 0.3 * Math.random()), by + bh * (0.4 + 0.3 * Math.random()), 180);
      await wait(80 + 80 * Math.random());

      if (runIdRef.current !== currentRun) {
        mark.remove();
        tip?.remove();
        return;
      }

      mark.remove();
      tip?.remove();

      // 4. Done state & Flash
      block.dataset.state = 'done';
      block.dataset.flash = '';
      setTimeout(() => {
        if (runIdRef.current === currentRun) delete block.dataset.flash;
      }, 600);

      // Pixels dissolve
      const paintColor = block.dataset.paint || cur.c;
      const cols = 10;
      const rows = Math.min(24, Math.max(5, Math.round((bh / Math.max(bw, 1)) * 10)));
      const pixels = document.createElement('div');
      pixels.className = styles.pixels;
      pixels.style.setProperty('--c', paintColor);
      pixels.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
      pixels.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const sp = document.createElement('span');
          sp.style.animationDelay = `${Math.round(((rows - 1 - r) / rows) * 200 + 80 * Math.random())}ms`;
          pixels.appendChild(sp);
        }
      }
      block.appendChild(pixels);
      setTimeout(() => pixels.remove(), 1000);

      // Roll tallies
      block.querySelectorAll('[data-tally]').forEach(tally => rollTally(tally, currentRun));

      // Type headlines
      await typeInOverlay(block, cur, currentRun);

      if (runIdRef.current !== currentRun) return;
      setProgress(p => ({ ...p, done: p.done + 1 }));
      pushLog(cur, block.dataset.log || `Finished ${block.dataset.code || 'a block'}`);

      cur.busy = false;
    };

    const input = new AbortController();
    let followsBuild = true;
    const releaseScroll = () => { followsBuild = false; };
    for (const event of ['wheel', 'touchmove']) {
      window.addEventListener(event, releaseScroll, { passive: true, signal: input.signal });
    }
    window.addEventListener('keydown', event => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
        releaseScroll();
      }
    }, { signal: input.signal });

    // Move the viewport before each group starts drawing, keeping the cursors on screen.
    const follow = (block, currentRun) => {
      const top = block.getBoundingClientRect().top;
      const visibleHeight = innerHeight - (innerWidth <= 740 ? 84 : 150);
      if (!followsBuild || (top >= 0 && top < visibleHeight * 0.62)) return Promise.resolve();

      const start = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      const end = Math.min(max, Math.max(0, start + top - Math.min(110, innerHeight * 0.15)));
      const duration = Math.min(670, 360 + Math.abs(end - start) * 0.2);
      const started = performance.now();

      return new Promise(resolve => {
        const move = now => {
          if (runIdRef.current !== currentRun || !followsBuild) {
            resolve();
            return;
          }
          const progress = Math.min(1, (now - started) / duration);
          window.scrollTo({ top: start + (end - start) * easeInOutCubic(progress), behavior: 'instant' });
          if (progress < 1) requestAnimationFrame(move);
          else resolve();
        };
        requestAnimationFrame(move);
      });
    };

    const sections = [...page.querySelectorAll('[data-section]')];
    const byPosition = (first, second) =>
      first.getBoundingClientRect().top - second.getBoundingClientRect().top;

    const runBuild = async () => {
      const currentRun = ++runIdRef.current;
      startTimeRef.current = performance.now();
      pushLog(cursors[0], 'Started building the page');
      let nextCursor = 0;

      for (const section of sections) {
        const pending = [...section.querySelectorAll('[data-block]')].sort(byPosition);
        while (pending.length && runIdRef.current === currentRun) {
          const next = pending[0];
          const cutoff = next.getBoundingClientRect().top + Math.min(220, innerHeight * 0.25);
          let batchSize = 1;
          while (batchSize < pending.length && batchSize < 7 && pending[batchSize].getBoundingClientRect().top < cutoff) {
            batchSize++;
          }
          const batch = pending.splice(0, batchSize);
          await follow(next, currentRun);
          if (runIdRef.current !== currentRun) return;

          const rect = next.getBoundingClientRect();
          focusCenter = { x: innerWidth / 2, y: scrollY + rect.top + Math.min(rect.height / 2, 120) };
          const assigned = new Set();

          await Promise.all(batch.map(block => {
            let cursor = cursors.find(agent => agent.name === block.dataset.agent && !assigned.has(agent));
            while (!cursor) {
              const candidate = cursors[nextCursor % cursors.length];
              nextCursor++;
              if (!assigned.has(candidate)) cursor = candidate;
            }
            assigned.add(cursor);
            return buildBlock(block, cursor, currentRun);
          }));
        }
      }

      if (runIdRef.current === currentRun) setIsPlaying(false);
    };

    runBuild();

    return () => {
      runIdRef.current++;
      cancelAnimationFrame(animId);
      input.abort();
      layer.replaceChildren();
      page.querySelectorAll('[data-tally]').forEach(tally => { tally.textContent = tally.dataset.tally; });
      page.querySelectorAll('[data-typing]').forEach(heading => {
        delete heading.dataset.typing;
        heading.querySelector(`.${styles.typing}`)?.remove();
      });
      page.querySelectorAll(`.${styles.pixels}`).forEach(pixels => pixels.remove());
      blocks.forEach(block => {
        delete block.dataset.state;
        delete block.dataset.flash;
      });
    };
  }, [easeInOutCubic, isPlaying, pushLog]);

  const stopBuild = () => setIsPlaying(false);

  const skipBuild = () => {
    runIdRef.current++;
    stopBuild();
    pageRef.current.querySelector('#main').focus({ preventScroll: true });
  };

  const replayBuild = () => {
    pageRef.current.querySelector('#main').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsPlaying(true);
  };

  return (
    <div className={styles.page} data-playing={isPlaying || undefined} ref={pageRef}>
      <div aria-hidden="true" className={styles.layer} ref={layerRef} />
      <a className={styles.skipLink} href="#main" onClick={stopBuild}>Skip to content</a>
      <header className={styles.siteHeader}>
        <a className={styles.wordmark} href="/">Vishwanath’s Portfolio</a>
        <nav aria-label="Portfolio">
          {routes.slice(0, -1).map(item => (
            <a key={item.path} href={item.path} aria-current={route === item ? 'page' : undefined}>{item.label}</a>
          ))}
        </nav>
        <a className={styles.headerContact} href="/contact/" aria-current={route?.path === '/contact/' ? 'page' : undefined}>Get in touch <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main" tabIndex={-1} className={isHome ? styles.home : undefined}>
        {isHome && (
          <>
            <section className={styles.hero} aria-labelledby="hero-heading" data-section>
              <div className={styles.sky} aria-hidden="true" data-block data-agent="Horizon" data-log="painted the sky">
                <div className={styles.fill}>
                  <span className={styles.cloud} />
                  <span className={styles.cloud} />
                  <span className={styles.cloud} />
                </div>
              </div>
              <div className={styles.heroIdentity}>
                <h1 id="hero-heading" className={styles.heroName} data-block data-agent="Conductor" data-log="set the name">
                  <span className={styles.fill}>
                    <span className={styles.heroGreeting}>Hey folks! I’m</span>{' '}
                    <span data-type>Vishwanath Barve</span>
                  </span>
                </h1>
                <div className={styles.heroCopy} data-block data-agent="Forge" data-log="added the portfolio summary">
                  <div className={styles.fill}>
                    <p className={styles.heroRole}>I build software and do machine learning research</p>
                    <p>I like taking a problem from the math on a page to something I can build, test, and put to use. I compete in programming contests and help students make their first open-source contributions.</p>
                    <a className={styles.primaryLink} href="/projects/">View projects <span aria-hidden="true">→</span></a>
                  </div>
                </div>
              </div>
              <div className={styles.heroSidebar}>
                <figure className={styles.heroPortrait} data-block data-agent="Lens" data-log="framed the homepage portrait">
                  <div className={styles.fill}>
                    <img src="/photos/vishwanath-portrait.jpg" alt="Vishwanath Barve in front of a Google sign"
                      width="824" height="720" decoding="async" fetchPriority="high" />
                  </div>
                </figure>
                <aside className={styles.currentPanel} aria-labelledby="current-heading" data-block data-agent="Relay" data-log="added the current roles">
                  <div className={styles.fill}>
                    <h2 id="current-heading" className={styles.eyebrow}>Currently</h2>
                    <Entries entries={currentRoles} />
                  </div>
                </aside>
              </div>
              <dl className={styles.highlights} aria-label="Career highlights">
                {careerHighlights.map(([value, label, context]) => (
                  <div key={label} data-block data-log={'added ' + label.toLowerCase()}>
                    <div className={styles.fill}>
                      <dt>{label}{context && <span className={styles.highlightContext}>{context}</span>}</dt>
                      <dd data-tally={value}>{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </section>

            <section id="moments" className={styles.homeMoments} aria-labelledby="moments-heading" data-section>
              <div className={styles.momentsIntro} data-block data-agent="Type" data-log="wrote the photo introduction">
                <div className={styles.fill}>
                  <h2 id="moments-heading">Away from the keyboard</h2>
                  <p>I’m glad I got to meet Prof. V. Kamakoti and Prof. Prakash C. Ghosh, one of my inspirations.</p>
                  <p>These photos also take me back to my first in-person hackathon, my first guest session, and my visits to ICTS in Bengaluru and IIT Bombay.</p>
                </div>
              </div>
              <div className={styles.momentsGrid}>
                {homeMoments.map(moment => (
                  <MomentPhoto key={moment.src} moment={moment} />
                ))}
              </div>
            </section>

            <TravelMap />

            <section className={styles.homeDirectory} aria-labelledby="directory-heading" data-section>
              <blockquote className={styles.personalQuote} data-block data-agent="Conductor" data-log="added the personal motto">
                <div className={styles.fill}>
                  <p>“My haters are many. My equals are none.”</p>
                </div>
              </blockquote>
              <h2 id="directory-heading" data-block data-agent="Check" data-log="labeled the portfolio directory">
                <span className={styles.fill}>Explore the portfolio</span>
              </h2>
              <div className={styles.directoryGrid}>
                {routes.slice(1, -1).map(item => (
                  <a className={styles.directoryCard} key={item.path} href={item.path} data-tone={item.tone}
                    data-block data-agent={item.agent} data-log={'linked ' + item.label.toLowerCase()}>
                    <span className={styles.fill}>
                      <span className={styles.directoryTitle}>{item.label}<span aria-hidden="true">→</span></span>
                      <span>{item.description}</span>
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </>
        )}

        {route?.path === '/projects/' && (
          <Section route={route}>
            <div className={styles.projectGrid}>
              {projects.map(({ name, area, description, tools, code, demo }) => (
                <article className={styles.projectCard} key={name} data-block data-log={'placed ' + name}>
                  <div className={styles.fill}>
                    <p className={styles.eyebrow}>{area}</p>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    {tools && <Tags items={tools} />}
                    {code && (
                      <div className={styles.projectLinks}>
                        {demo && <ExternalLink href={demo}>Live exhibition</ExternalLink>}
                        <ExternalLink href={code}>Source code</ExternalLink>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Section>
        )}

        {route?.path === '/experience/' && (
          <Section route={route} className={styles.profileSection}>
            <ContentGroup title="Current roles">
              <Entries entries={currentRoles} className={styles.entryGrid + ' ' + styles.organizationCards} logos={organizationLogo} animate />
            </ContentGroup>
            <div className={styles.columns}>
              <ContentGroup title="Research">
                <Entries entries={research} className={styles.organizationCards} logos={organizationLogo} animate />
              </ContentGroup>
              <ContentGroup title="Software engineering">
                <Entries entries={engineering} className={styles.organizationCards} logos={organizationLogo} animate />
              </ContentGroup>
            </div>
          </Section>
        )}

        {route?.path === '/competitive-programming/' && (
          <Section route={route} className={styles.profileSection}>
            <Intro>I coach competitive programmers and work on algorithms, data structures, and theoretical computer science.</Intro>
            <Entries entries={contests} className={styles.entryGrid + ' ' + styles.organizationCards} logos={contestLogo} animate />
            <Intro><ExternalLink href={links['ICPC profile']}>ICPC profile</ExternalLink></Intro>
          </Section>
        )}

        {route?.path === '/community/' && (
          <Section route={route} className={styles.profileSection}>
            <div className={styles.communityIntro}>
              <Intro>I’ve mentored 500+ students and developers across 17 open-source programs, including GirlScript Summer of Code, Social Winter and Summer of Code, Kharagpur Winter of Code, Elite Coders Winter of Code, and Open Source Connect. I’ve also mentored through USAII’s Global AI Hackathon, Unstop, and the Microsoft Learn Student Ambassador PCU chapter.</Intro>
              <figure className={styles.communityPhoto} data-block data-agent="Relay" data-log="placed the conference photo">
                <div className={styles.fill}>
                  <img src="/photos/vishwanath-google-cloud.jpg" alt="Vishwanath Barve at a podium with the Google Cloud logo"
                    width="1254" height="1254" loading="lazy" decoding="async" />
                </div>
              </figure>
            </div>
            <Entries entries={community} className={styles.entryGrid + ' ' + styles.organizationCards} logos={communityLogo} animate />
            <ContentGroup title="Hackathons &amp; recognition">
              <Entries entries={recognition} className={styles.entryGrid} animate />
            </ContentGroup>
          </Section>
        )}

        {route?.path === '/tech-stack/' && (
          <Section route={route}>
            <ul className={styles.techGrid}>
              {tech.map(([area, tools]) => (
                <li key={area} data-block data-log={'added ' + area.toLowerCase()}>
                  <div className={styles.fill}>
                    <h3>{area}</h3>
                    <SkillTiles items={tools.split(', ')} />
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {route?.path === '/education/' && (
          <Section route={route} className={styles.profileSection}>
            <Entries entries={education} className={styles.entryGrid + ' ' + styles.organizationCards} logos={organizationLogo} animate />
            <div className={styles.columns + ' ' + styles.educationDetails}>
              <ContentGroup title="Certifications &amp; courses">
                <Entries entries={credentials} animate />
              </ContentGroup>
              <ContentGroup title="Languages">
                <Entries entries={languages} animate />
              </ContentGroup>
            </div>
          </Section>
        )}

        {route?.path === '/blog/' && (
          <Section route={route}>
            <ArticleCard article={featuredArticle} featured />
            <section className={styles.articleSection} aria-labelledby="archive-heading">
              <div className={styles.archiveHeading}>
                <h2 id="archive-heading">More from Medium</h2>
                <ExternalLink href={links.Medium}>View all posts</ExternalLink>
              </div>
              <div className={styles.articleGrid}>
                {articles.map(article => <ArticleCard key={article.url} article={article} />)}
              </div>
            </section>
          </Section>
        )}

        {route?.path === '/contact/' && (
          <Section route={route}>
            <Intro>I’m open to ML research collaborations, software engineering and AI opportunities, open-source projects, and competitive programming mentorship.</Intro>
            <div data-block data-log="wired the contact links">
              <div className={styles.fill + ' ' + styles.contactLinks}>
                {Object.entries(links).map(([label, href]) => (
                  <ExternalLink key={label} href={href}>{label}</ExternalLink>
                ))}
              </div>
            </div>
          </Section>
        )}

        {!route && (
          <Section>
            <a href="/">Back to home <span aria-hidden="true">↗</span></a>
          </Section>
        )}
      </main>
      <footer className={styles.siteFooter}>
        <div className={styles.footerIdentity}>
          <a className={styles.wordmark} href="/">Vishwanath Barve</a>
          {route && !isPlaying && (
            <button className={styles.playButton} type="button" onClick={replayBuild}>Replay the build <span aria-hidden="true">↻</span></button>
          )}
        </div>
        <nav className={styles.footerLinks} aria-label="Profiles and contact">
          {Object.entries(links).map(([label, href]) => (
            <ExternalLink key={label} href={href}>{label === 'ICPC profile' ? 'ICPC · ' + icpcId : label}</ExternalLink>
          ))}
        </nav>
      </footer>

      {isPlaying && (
        <aside className={styles.log} aria-label="Build animation">
          <header>
            <span>12 agents at work</span>
            <span>{progress.done}/{progress.total}</span>
          </header>
          <ol aria-hidden="true">
            {logs.map((item, index) => (
              <li key={index}>
                <time>{item.t}</time>
                <b style={{ background: item.c, color: item.on }}>{item.name}</b>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
          <button type="button" onClick={skipBuild}>Skip to End</button>
        </aside>
      )}
    </div>
  );
}

function MomentPhoto({ moment }) {
  return (
    <div id={moment.id} className={styles.momentCard} data-block data-agent="Frame" data-log={'added the photo for ' + moment.title}>
      <figure className={styles.fill}>
        <div className={styles.momentMedia}>
          <img src={moment.src} alt={moment.alt} width={moment.width} height={moment.height}
            loading="lazy" decoding="async" />
        </div>
        <figcaption>
          <strong>{moment.title}</strong>
          <span>{moment.description}</span>
        </figcaption>
      </figure>
    </div>
  );
}

function ArticleCard({ article, featured = false }) {
  const Heading = featured ? 'h2' : 'h3';
  return (
    <article className={featured ? styles.articleCard + ' ' + styles.featuredArticle : styles.articleCard}
      data-block data-agent={featured ? 'Atlas' : undefined} data-log="added a Medium article">
      <div className={styles.fill}>
        <div className={styles.articleCopy}>
          <p className={styles.articleMeta}>
            <span>{article.topic}</span>
            <time dateTime={article.date}>{dateFormat.format(new Date(article.date))}</time>
          </p>
          <Heading><ExternalLink href={article.url}>{article.title}</ExternalLink></Heading>
          <p>{article.summary}</p>
        </div>
      </div>
    </article>
  );
}

function Section({ route, children, className }) {
  return (
    <section className={className ? styles.contentSection + ' ' + className : styles.contentSection}
      aria-labelledby="page-heading" data-section={route ? true : undefined}>
      <header className={styles.pageHeading} data-tone={route?.tone || 'blue'}
        data-block={route ? true : undefined} data-agent={route?.agent || 'Conductor'} data-log="set the page title">
        <div className={styles.fill}>
          <h1 id="page-heading"><span data-type>{route?.title || 'Page not found'}</span></h1>
          {route?.description && <p>{route.description}</p>}
        </div>
      </header>
      {children}
    </section>
  );
}

function ContentGroup({ title, children }) {
  return (
    <section className={styles.contentGroup}>
      <h2 className={styles.subheading} data-block data-log={'labeled ' + title.toLowerCase()}>
        <span className={styles.fill}>{title}</span>
      </h2>
      {children}
    </section>
  );
}

function Intro({ children }) {
  return (
    <p className={styles.sectionCopy} data-block data-log="placed the introduction">
      <span className={styles.fill}>{children}</span>
    </p>
  );
}

function Entries({ entries, className, animate, logos }) {
  return (
    <ul className={className ? styles.entries + ' ' + className : styles.entries}>
      {entries.map(([name, role, description, href]) => (
        <li key={name} data-block={animate ? true : undefined} data-log={animate ? 'added ' + name : undefined}>
          <div className={logos ? styles.fill + ' ' + styles.brandedEntry : styles.fill}>
            {logos && <OrganizationMark name={name} src={logos(name)} />}
            <h3>{href ? <ExternalLink href={href}>{name}</ExternalLink> : name}</h3>
            {role && <p className={styles.entryRole}>{role}</p>}
            {description && <p>{description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function OrganizationMark({ name, src }) {
  if (src) return <Logo src={src} className={styles.entryLogo} />;
  const initials = name.split(/\s+/).slice(0, 3).map(word => word[0]).join('').toUpperCase();
  return <span className={styles.entryLogo + ' ' + styles.initials} aria-hidden="true">{initials}</span>;
}

function SkillTiles({ items }) {
  return (
    <ul className={styles.skillTiles} aria-label="Technologies">
      {items.map(name => (
        <li key={name}>
          <Logo src={techLogo(name)} className={styles.skillLogo} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

function Logo({ src, className }) {
  if (!src) return null;
  return (
    <span className={className} aria-hidden="true">
      <img src={src} alt="" loading="lazy" decoding="async" />
    </span>
  );
}

function Tags({ items }) {
  return (
    <ul className={styles.tags} aria-label="Technologies">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

function ExternalLink({ href, children }) {
  return href.startsWith('mailto:')
    ? <a href={href}>{children} <span aria-hidden="true">↗</span></a>
    : <a href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}
