(() => {
  "use strict";

  // WBArts (https://sva.hypd.asia) card thumbnail mapping.
  // Every entry is verified directly against WBArts Japanese class pages (/ja/cards/<class>)
  // and primary deck sources in data.json.
  const CARD_IMAGES = {
    // ロイヤル
    "寛厳の音帥・セザール": "https://sva.hypd.asia/data/thumbs-400/107241200.webp",
    "バニー＆バロン": "https://sva.hypd.asia/data/thumbs-400/108241100.webp",
    "安穏の好事家": "https://sva.hypd.asia/data/thumbs-400/110231100.webp",
    "バルバロス": "https://sva.hypd.asia/data/thumbs-400/109241100.webp",
    "クイックブレイダー": "https://sva.hypd.asia/data/thumbs-400/100211100.webp",

    // エルフ
    "ティア": "https://sva.hypd.asia/data/thumbs-400/108141200.webp",
    "エターナルクリスタリア・ティア": "https://sva.hypd.asia/data/thumbs-400/108141200.webp",
    "セタス＆メイシア": "https://sva.hypd.asia/data/thumbs-400/108141100.webp",
    "離合の有終・セタス＆メイシア": "https://sva.hypd.asia/data/thumbs-400/108141100.webp",
    "自然の妖精姫・アリア": "https://sva.hypd.asia/data/thumbs-400/101141100.webp",
    "煙管の咎人・マガチヨ": "https://sva.hypd.asia/data/thumbs-400/109141100.webp",
    "虫風花・ミロク": "https://sva.hypd.asia/data/thumbs-400/105141200.webp",
    "煌撃の戦士・ベイル": "https://sva.hypd.asia/data/thumbs-400/101131300.webp",
    "フォレストシバルリー・シンシア": "https://sva.hypd.asia/data/thumbs-400/102131100.webp",
    "太古の妖精・ルフレ": "https://sva.hypd.asia/data/thumbs-400/108121100.webp",
    "鳥獣の述懐": "https://sva.hypd.asia/data/thumbs-400/110123100.webp",
    "ローフラッド": "https://sva.hypd.asia/data/thumbs-400/105141100.webp",
    "ダストデイズ": "https://sva.hypd.asia/data/thumbs-400/107141100.webp",

    // ドラゴン
    "バーンドナイト": "https://sva.hypd.asia/data/thumbs-400/107441100.webp",
    "ノマグダラ": "https://sva.hypd.asia/data/thumbs-400/109441200.webp",
    "バハムート": "https://sva.hypd.asia/data/thumbs-400/108041100.webp",

    // ビショップ
    "荒廃の繁殖": "https://sva.hypd.asia/data/thumbs-400/110623100.webp",
    "希望の光彩・リテュエル": "https://sva.hypd.asia/data/thumbs-400/108641200.webp",
    "有翼の石像": "https://sva.hypd.asia/data/thumbs-400/100622100.webp",
    "アズヴォルト": "https://sva.hypd.asia/data/thumbs-400/109032100.webp",
    "リアントース": "https://sva.hypd.asia/data/thumbs-400/106641200.webp",
    "レゼアル": "https://sva.hypd.asia/data/thumbs-400/110041100.webp",
    "霧巻花・クキシロ": "https://sva.hypd.asia/data/thumbs-400/105641200.webp",
    "崇奉の怯者": "https://sva.hypd.asia/data/thumbs-400/106611100.webp",

    // ウィッチ（対面・自デッキ共通）
    "ララアンセム": "https://sva.hypd.asia/data/thumbs-400/107341100.webp",
    "キマイラ": "https://sva.hypd.asia/data/thumbs-400/110341200.webp",
    "リンクル": "https://sva.hypd.asia/data/thumbs-400/105341100.webp",
    "テトラ＆ラティカ": "https://sva.hypd.asia/data/thumbs-400/108341100.webp",
    "旧き天晶・カルギデンスラ": "https://sva.hypd.asia/data/thumbs-400/106341200.webp",
    "天晶の深淵": "https://sva.hypd.asia/data/thumbs-400/900343300.webp",
    "万術の咎人・セフィー": "https://sva.hypd.asia/data/thumbs-400/109341100.webp",
    "恩愛の大地・テトラ＆ラティカ": "https://sva.hypd.asia/data/thumbs-400/108341100.webp",
    "大遊戯世界": "https://sva.hypd.asia/data/thumbs-400/105032100.webp",
    "鋼鉄の微睡み": "https://sva.hypd.asia/data/thumbs-400/108333100.webp",
    "心酔の研究者": "https://sva.hypd.asia/data/thumbs-400/109321100.webp",
    "ストームブラスト": "https://sva.hypd.asia/data/thumbs-400/101313200.webp",
    "過剰反応": "https://sva.hypd.asia/data/thumbs-400/109313100.webp",
    "没入の実験体": "https://sva.hypd.asia/data/thumbs-400/109311100.webp",
    "相承の意思": "https://sva.hypd.asia/data/thumbs-400/108033100.webp",
    "睦まやかな団欒": "https://sva.hypd.asia/data/thumbs-400/108323100.webp",
    "マナリアスクリプター・ティコ": "https://sva.hypd.asia/data/thumbs-400/108331100.webp",
    "人らしい愛": "https://sva.hypd.asia/data/thumbs-400/109323100.webp",
    "魔恋の慕情・シイム": "https://sva.hypd.asia/data/thumbs-400/106341100.webp",
    "恍惚の才媛": "https://sva.hypd.asia/data/thumbs-400/109331100.webp",
    "烏ノ涅": "https://sva.hypd.asia/data/thumbs-400/109333100.webp",

    // エルフ（自デッキ追加分）
    "純粋なるウォーターフェアリー": "https://sva.hypd.asia/data/thumbs-400/101121200.webp",
    "妖精の招集": "https://sva.hypd.asia/data/thumbs-400/101113100.webp",
    "ヘレティックハーミット・シトラス": "https://sva.hypd.asia/data/thumbs-400/108111200.webp",
    "不殺の継承者・クルル": "https://sva.hypd.asia/data/thumbs-400/103141100.webp",
    "薫交の天宮・バックウッド": "https://sva.hypd.asia/data/thumbs-400/101131200.webp",
    "水鏡の信頼": "https://sva.hypd.asia/data/thumbs-400/108133100.webp",

    // ネメシス
    "ランペイジ": "https://sva.hypd.asia/data/thumbs-400/110741100.webp",
    "ディメンションストレンジャー": "https://sva.hypd.asia/data/thumbs-400/110741200.webp",
    "ツヴァイ": "https://sva.hypd.asia/data/thumbs-400/102741100.webp",
    "オーキス": "https://sva.hypd.asia/data/thumbs-400/101741200.webp",

    // ナイトメア
    "タイトロープキャット": "https://sva.hypd.asia/data/thumbs-400/107521100.webp",
    "イステンデッド": "https://sva.hypd.asia/data/thumbs-400/109541100.webp",
    "ミルティオ＆ルーゼン": "https://sva.hypd.asia/data/thumbs-400/105541100.webp",
  };

  const CLASS_ORDER = [
    "全て",
    "エルフ",
    "ロイヤル",
    "ウィッチ",
    "ドラゴン",
    "ナイトメア",
    "ビショップ",
    "ネメシス",
  ];

  const CLASS_COLOR_VAR = {
    "エルフ": "var(--cls-elf)",
    "ロイヤル": "var(--cls-royal)",
    "ウィッチ": "var(--cls-witch)",
    "ドラゴン": "var(--cls-dragon)",
    "ナイトメア": "var(--cls-nightmare)",
    "ビショップ": "var(--cls-bishop)",
    "ネメシス": "var(--cls-nemesis)",
  };

  const FAVOR_CLASS = {
    "有利": "favor-good",
    "不利": "favor-bad",
    "未確認": "favor-unknown",
    "諸説あり": "favor-mixed",
    "五分": "favor-even",
  };

  const state = {
    data: null,
    activeDeck: "sephie",
    selectedTempoVariant: 0,
    selectedClass: "全て",
    query: "",
  };

  const el = {
    expansionTag: document.getElementById("expansion-tag"),
    siteTitle: document.getElementById("site-title"),
    siteSubtitle: document.getElementById("site-subtitle"),
    notebookLink: document.getElementById("notebook-link"),
    tier1List: document.getElementById("tier1-list"),
    deckSwitcher: document.getElementById("deck-switcher"),
    mydeckPlanHeading: document.getElementById("mydeck-plan-heading"),
    mydeckPlan: document.getElementById("mydeck-plan"),
    mydeckMulligan: document.getElementById("mydeck-mulligan"),
    tempoVariants: document.getElementById("tempo-variants"),
    mydeckName: document.getElementById("mydeck-name"),
    mydeckTotal: document.getElementById("mydeck-total"),
    mydeckNote: document.getElementById("mydeck-note"),
    mydeckCards: document.getElementById("mydeck-cards"),
    mydeckEmpty: document.getElementById("mydeck-empty"),
    mydeckEmptySources: document.getElementById("mydeck-empty-sources"),
    mydeckPortalWrap: document.getElementById("mydeck-portal-wrap"),
    mydeckPortalLink: document.getElementById("mydeck-portal-link"),
    classChips: document.getElementById("class-chips"),
    deckSearch: document.getElementById("deck-search"),
    searchClear: document.getElementById("search-clear"),
    resultCount: document.getElementById("result-count"),
    matchupList: document.getElementById("matchup-list"),
    emptyState: document.getElementById("empty-state"),
    resetFilters: document.getElementById("reset-filters"),
    errorState: document.getElementById("error-state"),
    errorMessage: document.getElementById("error-message"),
  };

  function createThumb(cardName, wrapClass, imgClass, onAllEmptyParent) {
    const url = CARD_IMAGES[cardName];
    if (!url) return null;

    const wrap = document.createElement("span");
    wrap.className = wrapClass;
    wrap.title = cardName;

    const img = document.createElement("img");
    img.className = imgClass;
    img.alt = cardName;
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.onerror = () => {
      wrap.remove();
      if (onAllEmptyParent && onAllEmptyParent.children.length === 0) {
        onAllEmptyParent.remove();
      }
    };
    img.src = url;

    wrap.appendChild(img);
    return wrap;
  }

  function renderHeader(data) {
    document.title = data.title || document.title;
    el.expansionTag.textContent = data.expansion || "";
    el.siteTitle.textContent = data.title || "";
    el.siteSubtitle.textContent = data.subtitle || "";

    if (data.notebookUrl) {
      el.notebookLink.href = data.notebookUrl;
      el.notebookLink.hidden = false;
    }

    // Tier 1 pills (tapping filters search to that deck for quick lookup)
    el.tier1List.innerHTML = "";
    (data.tier1 || []).forEach((name) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tier1-pill";
      btn.textContent = name;
      btn.title = `「${name}」で絞り込む`;
      btn.addEventListener("click", () => {
        state.selectedClass = "全て";
        state.query = name;
        el.deckSearch.value = name;
        el.searchClear.hidden = false;
        renderClassChips();
        renderMatchups();
        el.matchupList.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
      el.tier1List.appendChild(btn);
    });

    renderDeckSwitcher();
    renderMyDeck();
  }

  function renderDeckSwitcher() {
    if (!el.deckSwitcher) return;
    el.deckSwitcher.querySelectorAll(".deck-switch-btn").forEach((btn) => {
      const isActive = btn.dataset.deck === state.activeDeck;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function renderDeckCards(cards) {
    const sortedCards = [...(cards || [])].sort(
      (a, b) => (a.cost ?? 0) - (b.cost ?? 0)
    );
    const totalCount = sortedCards.reduce((sum, c) => sum + (c.count || 0), 0);
    el.mydeckTotal.textContent = `${totalCount}枚`;
    el.mydeckTotal.hidden = false;

    el.mydeckCards.innerHTML = "";
    el.mydeckCards.hidden = false;
    sortedCards.forEach((card) => {
      const li = document.createElement("li");
      li.className = `deck-card-row${card.key ? " is-key" : ""}`;

      const cost = document.createElement("span");
      cost.className = "cost-orb";
      cost.textContent = String(card.cost);
      cost.setAttribute("aria-label", `コスト${card.cost}`);
      li.appendChild(cost);

      const thumb = createThumb(
        card.name,
        "deck-card-thumb-wrap",
        "deck-card-thumb"
      );
      if (thumb) li.appendChild(thumb);

      const name = document.createElement("span");
      name.className = "deck-card-name";
      name.textContent = card.name;
      li.appendChild(name);

      const count = document.createElement("span");
      count.className = "deck-card-count";
      count.textContent = `×${card.count}`;
      li.appendChild(count);

      el.mydeckCards.appendChild(li);
    });
  }

  function renderMyDeck() {
    if (!state.data) return;

    if (state.activeDeck === "tempo" && state.data.tempoDeck) {
      const tempoDeck = state.data.tempoDeck;
      const variants = tempoDeck.variants || [];
      if (state.selectedTempoVariant >= variants.length) {
        state.selectedTempoVariant = 0;
      }
      const variant = variants[state.selectedTempoVariant] || {};

      el.mydeckPlanHeading.textContent = `${tempoDeck.name || "テンポエルフ"}の勝ち筋`;

      el.mydeckPlan.innerHTML = "";
      (variant.plan || []).slice(0, 4).forEach((line) => {
        const li = document.createElement("li");
        li.textContent = line;
        el.mydeckPlan.appendChild(li);
      });

      el.mydeckMulligan.innerHTML = "";
      (variant.mulligan || []).forEach((line) => {
        const li = document.createElement("li");
        li.textContent = line;
        el.mydeckMulligan.appendChild(li);
      });

      el.tempoVariants.innerHTML = "";
      if (variants.length > 0) {
        variants.forEach((v, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          const isActive = idx === state.selectedTempoVariant;
          btn.className = `variant-chip${isActive ? " is-active" : ""}`;
          btn.setAttribute("aria-pressed", String(isActive));
          btn.textContent = v.label || `型${idx + 1}`;
          btn.addEventListener("click", () => {
            if (state.selectedTempoVariant === idx) return;
            state.selectedTempoVariant = idx;
            renderMyDeck();
          });
          el.tempoVariants.appendChild(btn);
        });
        el.tempoVariants.hidden = false;
      } else {
        el.tempoVariants.hidden = true;
      }

      el.mydeckName.textContent = variant.label || tempoDeck.name || "テンポエルフ";
      if (variant.note) {
        el.mydeckNote.textContent = variant.note;
        el.mydeckNote.hidden = false;
      } else {
        el.mydeckNote.textContent = "";
        el.mydeckNote.hidden = true;
      }

      const cards = variant.cards || [];
      if (cards.length > 0) {
        renderDeckCards(cards);
        el.mydeckEmpty.hidden = true;
      } else {
        el.mydeckCards.innerHTML = "";
        el.mydeckCards.hidden = true;
        el.mydeckTotal.textContent = "";
        el.mydeckTotal.hidden = true;

        el.mydeckEmptySources.innerHTML = "";
        (tempoDeck.sources || []).forEach((src) => {
          const a = document.createElement("a");
          a.className = "portal-link";
          a.href = src.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = `${src.title} ↗`;
          el.mydeckEmptySources.appendChild(a);
        });
        el.mydeckEmpty.hidden = false;
      }

      el.mydeckPortalWrap.hidden = true;
      return;
    }

    const myDeck = state.data.myDeck || {};
    el.mydeckPlanHeading.textContent = `${myDeck.name || "自分のデッキ"}の勝ち筋`;
    el.mydeckName.textContent = `${myDeck.name || "自分のデッキ"} カードリスト`;
    el.mydeckNote.textContent = "";
    el.mydeckNote.hidden = true;
    el.tempoVariants.hidden = true;
    el.mydeckEmpty.hidden = true;

    el.mydeckPlan.innerHTML = "";
    (myDeck.plan || []).slice(0, 4).forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      el.mydeckPlan.appendChild(li);
    });

    el.mydeckMulligan.innerHTML = "";
    (myDeck.mulligan || []).forEach((line) => {
      const li = document.createElement("li");
      li.textContent = line;
      el.mydeckMulligan.appendChild(li);
    });

    renderDeckCards(myDeck.cards || []);

    if (myDeck.portalUrl) {
      el.mydeckPortalLink.href = myDeck.portalUrl;
      el.mydeckPortalWrap.hidden = false;
    } else {
      el.mydeckPortalWrap.hidden = true;
    }
  }

  function renderClassChips() {
    el.classChips.innerHTML = "";
    CLASS_ORDER.forEach((cls) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = state.selectedClass === cls;
      btn.className = `class-chip${isActive ? " is-active" : ""}`;
      btn.setAttribute("aria-pressed", String(isActive));

      if (CLASS_COLOR_VAR[cls]) {
        const dot = document.createElement("span");
        dot.className = "class-dot";
        dot.style.background = CLASS_COLOR_VAR[cls];
        dot.setAttribute("aria-hidden", "true");
        btn.appendChild(dot);
      }

      const label = document.createElement("span");
      label.textContent = cls;
      btn.appendChild(label);

      btn.addEventListener("click", () => {
        state.selectedClass = cls;
        renderClassChips();
        renderMatchups();
      });

      el.classChips.appendChild(btn);
    });
  }

  function buildMatchupCard(m) {
    const details = document.createElement("details");
    details.className = "matchup-card";
    details.dataset.id = m.id || "";
    if (CLASS_COLOR_VAR[m.className]) {
      details.style.setProperty("--card-accent", CLASS_COLOR_VAR[m.className]);
    }

    // Collapsed summary: deck name, class, favor badge + evidence badge, key card thumbs, 1-line threat
    const summary = document.createElement("summary");
    summary.className = "matchup-summary";

    const top = document.createElement("div");
    top.className = "summary-top";

    const titleGroup = document.createElement("div");
    titleGroup.className = "summary-title-group";

    const nameHeading = document.createElement("h2");
    nameHeading.className = "matchup-name";
    nameHeading.textContent = m.name;
    titleGroup.appendChild(nameHeading);

    const badgeRow = document.createElement("div");
    badgeRow.className = "badge-row";

    const classBadge = document.createElement("span");
    classBadge.className = "class-badge";
    if (CLASS_COLOR_VAR[m.className]) {
      const dot = document.createElement("span");
      dot.className = "class-dot";
      dot.style.background = CLASS_COLOR_VAR[m.className];
      dot.setAttribute("aria-hidden", "true");
      classBadge.appendChild(dot);
    }
    classBadge.appendChild(document.createTextNode(m.className));
    badgeRow.appendChild(classBadge);

    const favorBadge = document.createElement("span");
    favorBadge.className = `favor-badge ${FAVOR_CLASS[m.favor] || "favor-unknown"}`;
    favorBadge.textContent = m.favor || "未確認";
    badgeRow.appendChild(favorBadge);

    if (m.evidence) {
      const evBadge = document.createElement("span");
      evBadge.className = `evidence-badge${m.evidence === "単一ソース" ? " evidence-single" : ""}`;
      evBadge.textContent = m.evidence;
      badgeRow.appendChild(evBadge);
    }

    titleGroup.appendChild(badgeRow);
    top.appendChild(titleGroup);

    const right = document.createElement("div");
    right.className = "summary-right";

    const thumbs = document.createElement("div");
    thumbs.className = "keycard-thumbs";
    (m.keyCards || []).forEach((cardName) => {
      const thumb = createThumb(
        cardName,
        "keycard-thumb-wrap",
        "keycard-thumb",
        thumbs
      );
      if (thumb) thumbs.appendChild(thumb);
    });
    if (thumbs.children.length > 0) {
      right.appendChild(thumbs);
    }

    const chevron = document.createElement("span");
    chevron.className = "accordion-chevron";
    chevron.setAttribute("aria-hidden", "true");
    right.appendChild(chevron);

    top.appendChild(right);
    summary.appendChild(top);

    const threat = document.createElement("p");
    threat.className = "threat-line";
    threat.textContent = m.threat || "";
    summary.appendChild(threat);

    details.appendChild(summary);

    // Expanded body: Danger turns (max 3), Generic judgment (1), Sephie judgment (1), Sources
    const body = document.createElement("div");
    body.className = "matchup-body";

    const dangerItems = (m.danger || []).slice(0, 3);
    if (dangerItems.length > 0) {
      const dangerSection = document.createElement("section");
      dangerSection.className = "detail-section";

      const label = document.createElement("h3");
      label.className = "detail-label";
      label.textContent = "危険ターン";
      dangerSection.appendChild(label);

      const ul = document.createElement("ul");
      ul.className = "danger-list";

      dangerItems.forEach((d) => {
        const li = document.createElement("li");
        li.className = "danger-item";

        const head = document.createElement("div");
        head.className = "danger-head";

        const turn = document.createElement("span");
        turn.className = "danger-turn";
        turn.textContent = d.turn;
        head.appendChild(turn);

        const what = document.createElement("span");
        what.className = "danger-what";
        what.textContent = d.what;
        head.appendChild(what);

        li.appendChild(head);

        if (d.counter) {
          const counter = document.createElement("p");
          counter.className = "danger-counter";
          const tag = document.createElement("span");
          tag.className = "danger-counter-tag";
          tag.textContent = "対処:";
          counter.appendChild(tag);
          counter.appendChild(document.createTextNode(d.counter));
          li.appendChild(counter);
        }

        ul.appendChild(li);
      });

      dangerSection.appendChild(ul);
      body.appendChild(dangerSection);
    }

    const judgmentGrid = document.createElement("div");
    judgmentGrid.className = "judgment-grid";

    if (m.generic) {
      const gBox = document.createElement("div");
      gBox.className = "judgment-box";
      const gLabel = document.createElement("h3");
      gLabel.className = "detail-label";
      gLabel.textContent = "汎用判断";
      const gText = document.createElement("p");
      gText.className = "judgment-text";
      gText.textContent = m.generic;
      gBox.appendChild(gLabel);
      gBox.appendChild(gText);
      judgmentGrid.appendChild(gBox);
    }

    if (state.activeDeck === "tempo") {
      if (m.tempo) {
        const tBox = document.createElement("div");
        tBox.className = "judgment-box is-tempo";
        const tHead = document.createElement("div");
        tHead.className = "judgment-head";
        const tLabel = document.createElement("h3");
        tLabel.className = "detail-label";
        tLabel.textContent = "使う側メモ（テンポエルフ）";
        tHead.appendChild(tLabel);

        if (m.tempoEvidence) {
          const ev = document.createElement("span");
          ev.className = `evidence-badge is-compact${m.tempoEvidence === "単一ソース" ? " evidence-single" : ""}`;
          ev.textContent = m.tempoEvidence;
          tHead.appendChild(ev);
        }

        const tText = document.createElement("p");
        tText.className = "judgment-text";
        tText.textContent = m.tempo;
        tBox.appendChild(tHead);
        tBox.appendChild(tText);
        judgmentGrid.appendChild(tBox);
      }
    } else if (m.sephie) {
      const sBox = document.createElement("div");
      sBox.className = "judgment-box is-sephie";
      const sLabel = document.createElement("h3");
      sLabel.className = "detail-label";
      sLabel.textContent = "使う側メモ（セフィーウィッチ）";
      const sText = document.createElement("p");
      sText.className = "judgment-text";
      sText.textContent = m.sephie;
      sBox.appendChild(sLabel);
      sBox.appendChild(sText);
      judgmentGrid.appendChild(sBox);
    }

    if (judgmentGrid.children.length > 0) {
      body.appendChild(judgmentGrid);
    }

    const sources = m.sources || [];
    if (sources.length > 0) {
      const srcRow = document.createElement("div");
      srcRow.className = "source-row";
      const srcLabel = document.createElement("span");
      srcLabel.textContent = "出典:";
      srcRow.appendChild(srcLabel);

      sources.forEach((src) => {
        const a = document.createElement("a");
        a.className = "source-link";
        a.href = src.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = src.title;
        srcRow.appendChild(a);
      });

      body.appendChild(srcRow);
    }

    details.appendChild(body);
    return details;
  }

  function matchesFilter(m) {
    if (state.selectedClass !== "全て" && m.className !== state.selectedClass) {
      return false;
    }
    const q = state.query.trim().toLowerCase();
    if (!q) return true;

    const haystacks = [m.name, m.className, ...(m.keyCards || [])];
    return haystacks.some((s) => String(s || "").toLowerCase().includes(q));
  }

  function renderMatchups() {
    if (!state.data) return;
    const openIds = new Set(
      Array.from(el.matchupList.querySelectorAll("details.matchup-card[open]"))
        .map((node) => node.dataset.id)
        .filter(Boolean)
    );
    const all = state.data.matchups || [];
    const filtered = all.filter(matchesFilter);

    el.matchupList.innerHTML = "";
    filtered.forEach((m) => {
      const card = buildMatchupCard(m);
      if (m.id && openIds.has(m.id)) {
        card.open = true;
      }
      el.matchupList.appendChild(card);
    });

    const isFiltered = state.selectedClass !== "全て" || state.query.trim() !== "";
    el.resultCount.textContent = isFiltered
      ? `${filtered.length} / ${all.length}件`
      : `全${all.length}対面`;
    el.emptyState.hidden = filtered.length > 0;
  }

  function bindEvents() {
    if (el.deckSwitcher) {
      el.deckSwitcher.addEventListener("click", (event) => {
        const btn = event.target.closest(".deck-switch-btn");
        if (!btn) return;
        const nextDeck = btn.dataset.deck;
        if (!nextDeck || nextDeck === state.activeDeck) return;
        state.activeDeck = nextDeck;
        renderDeckSwitcher();
        renderMyDeck();
        renderMatchups();
      });
    }

    el.deckSearch.addEventListener("input", () => {
      state.query = el.deckSearch.value;
      el.searchClear.hidden = state.query.length === 0;
      renderMatchups();
    });

    el.searchClear.addEventListener("click", () => {
      state.query = "";
      el.deckSearch.value = "";
      el.searchClear.hidden = true;
      el.deckSearch.focus();
      renderMatchups();
    });

    el.resetFilters.addEventListener("click", () => {
      state.selectedClass = "全て";
      state.query = "";
      el.deckSearch.value = "";
      el.searchClear.hidden = true;
      renderClassChips();
      renderMatchups();
    });
  }

  async function init() {
    bindEvents();
    renderClassChips();

    try {
      const res = await fetch("./data.json", { cache: "no-cache" });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      state.data = await res.json();
      renderHeader(state.data);
      renderMatchups();
    } catch (err) {
      el.expansionTag.textContent = "";
      el.errorMessage.textContent = `data.json の読み込みに失敗しました（${err.message}）。ローカルサーバー経由で開いてください。`;
      el.errorState.hidden = false;
    }
  }

  init();
})();
