(() => {
  const data = window.PORTFOLIO || { games: [], furtherGames: [] };
  const gamesRoot = document.getElementById("games");
  const navRoot = document.getElementById("gameNav");
  const furtherRoot = document.getElementById("furtherGames");
  const statsRoot = document.getElementById("heroStats");

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };

  // Image with optional fallback (e.g. remote store icon -> local copy)
  const withFallback = (img, fallback) => {
    if (!fallback) return img;
    img.addEventListener("error", () => {
      if (img.src.indexOf(fallback) === -1) img.src = fallback;
    });
    return img;
  };

  const games = data.games.filter((g) => g.playables && g.playables.length);

  // Hero stats
  const studios = new Set(games.map((g) => g.studio).filter(Boolean));
  if (statsRoot) {
    [
      ["5+", "Years in playables"],
      [games.length + (data.furtherGames || []).length, "Games"],
      [studios.size, "Studios"]
    ].forEach(([value, label]) => {
      const stat = el("div", "hero-stat");
      stat.append(el("strong", "", String(value)), el("span", "", label));
      statsRoot.append(stat);
    });
  }

  const tile = (tag, name, iconSrc, fallback) => {
    const t = el(tag, "game-tile");
    const img = withFallback(el("img"), fallback);
    img.src = iconSrc;
    img.alt = "";
    img.loading = "lazy";
    t.append(img, el("span", "", name));
    return t;
  };

  // Game navigation tiles – jump to the game's section
  games.forEach((game) => {
    if (!navRoot) return;
    const t = tile("a", game.name, game.icon, game.iconFallback);
    t.href = "#" + game.id;
    t.addEventListener("click", (e) => {
      const target = document.getElementById(game.id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", "#" + game.id);
      target.classList.remove("flash");
      void target.offsetWidth;
      target.classList.add("flash");
    });
    navRoot.append(t);
  });

  // Game sections
  games.forEach((game) => {
    const section = el("section", "game-section");
    section.id = game.id;

    const head = el("header", "game-head");
    const icon = withFallback(el("img", "game-icon"), game.iconFallback);
    icon.src = game.icon;
    icon.alt = game.name + " icon";
    const titles = el("div", "game-head-text");
    titles.append(el("h2", "game-name", game.name));
    const meta = el("div", "game-meta");
    if (game.studio) meta.append(el("span", "meta-studio", game.studio));
    (game.tags || []).forEach((t) => meta.append(el("span", "tag", t)));
    titles.append(meta);
    head.append(icon, titles);
    section.append(head);

    const row = el("div", "card-row");
    game.playables.forEach((p) => {
      const card = el("article", "playable-card");
      const btn = el("button", "playable-thumb");
      btn.type = "button";
      btn.setAttribute("aria-label", "Play " + game.name + ": " + p.title);
      btn.dataset.url = p.file;
      const img = el("img");
      img.loading = "lazy";
      img.src = p.thumb || game.icon;
      img.alt = game.name + " – " + p.title;
      img.addEventListener("error", () => {
        const fb = game.iconFallback || game.icon;
        if (img.src.indexOf(fb) === -1) img.src = fb;
      });
      btn.append(img, el("span", "play-label", "Play"));
      if (p.badge) btn.append(el("span", "kpi-badge", p.badge));
      btn.addEventListener("click", () => openPlayable(p.file, game.name + " – " + p.title));

      const body = el("div", "card-body");
      body.append(el("h3", "card-title", p.title));
      if (p.description) body.append(el("p", "card-desc", p.description));
      card.append(btn, body);
      row.append(card);
    });
    section.append(row);
    gamesRoot.append(section);
  });

  // Further games
  (data.furtherGames || []).forEach((g) => {
    if (!furtherRoot) return;
    const t = tile("li", g.name, g.icon, g.iconFallback);
    if (g.prototype) {
      t.classList.add("is-proto");
      const img = t.querySelector("img");
      const wrap = el("span", "tile-icon");
      img.replaceWith(wrap);
      wrap.append(img, el("em", "proto-ribbon", "Prototype"));
      t.title = g.name + " – unreleased prototype";
    }
    furtherRoot.append(t);
  });

  // Dialog
  const dialog = document.getElementById("playableDialog");
  const frame = document.getElementById("dialogFrame");
  const dialogTitle = document.getElementById("dialogTitle");

  function openPlayable(url, title) {
    if (!dialog || !frame) return;
    frame.src = url;
    if (dialogTitle) dialogTitle.textContent = title;
    dialog.showModal();
  }

  if (dialog) {
    dialog.addEventListener("close", () => {
      frame.src = "about:blank";
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
})();
