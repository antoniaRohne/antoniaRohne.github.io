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

  const games = data.games.filter((g) => g.playables && g.playables.length);
  const playableCount = games.reduce((sum, g) => sum + g.playables.length, 0);

  // Hero stats
  if (statsRoot) {
    [
      [playableCount, "Playables"],
      [games.length + (data.furtherGames || []).length, "Games"],
      ["5+", "Years"]
    ].forEach(([value, label]) => {
      const stat = el("div", "hero-stat");
      stat.append(el("strong", "", String(value)), el("span", "", label));
      statsRoot.append(stat);
    });
  }

  // Game navigation chips
  games.forEach((game) => {
    if (!navRoot) return;
    const chip = el("a", "game-chip");
    chip.href = "#" + game.id;
    const icon = el("img");
    icon.src = game.icon;
    icon.alt = "";
    chip.append(icon, el("span", "", game.name));
    navRoot.append(chip);
  });

  // Game sections
  games.forEach((game) => {
    const section = el("section", "game-section");
    section.id = game.id;

    const head = el("header", "game-head");
    const icon = el("img", "game-icon");
    icon.src = game.icon;
    icon.alt = game.name + " icon";
    const titles = el("div", "game-head-text");
    titles.append(el("h2", "game-name", game.name));
    const meta = el("div", "game-meta");
    if (game.studio) meta.append(el("span", "meta-studio", game.studio));
    (game.tags || []).forEach((t) => meta.append(el("span", "tag", t)));
    meta.append(el("span", "tag tag-count", game.playables.length + (game.playables.length === 1 ? " playable" : " playables")));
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
        if (img.src.indexOf(game.icon) === -1) img.src = game.icon;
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
    const li = el("li");
    const icon = el("img", "further-game-icon");
    icon.src = g.icon;
    icon.alt = "";
    li.append(icon, el("span", "", g.name));
    furtherRoot.append(li);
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
