
// --- Data model: creators with style DNA ---
const CREATORS = [
  {
    id: "alphaAce",
    name: "AlphaAce",
    game: "bgmi",
    energy: "high",
    community: "competitive",
    watchFit: ["active", "loyal"],
    humour: "medium",
    toxicity: "medium",
    skillFocus: "high",
    variety: false,
    isRising: true,
    growthTag: "New BGMI grinder",
    note: "High APM, high stakes, calls out plays in real time."
  },
  {
    id: "calmZen",
    name: "CalmZen",
    game: "valorant",
    energy: "chill",
    community: "wholesome",
    watchFit: ["lurker", "loyal"],
    humour: "low",
    toxicity: "low",
    skillFocus: "medium",
    variety: false,
    isRising: true,
    growthTag: "Late-night chill",
    note: "Soft commentary, cosy vibes, perfect for background viewing."
  },
  {
    id: "toxicTiger",
    name: "ToxicTiger",
    game: "gta",
    energy: "high",
    community: "chaotic",
    watchFit: ["active"],
    humour: "high",
    toxicity: "high",
    skillFocus: "low",
    variety: true,
    isRising: false,
    growthTag: "",
    note: "RP chaos, loud reactions, meme-heavy chat energy."
  },
  {
    id: "coachMaster",
    name: "CoachMaster",
    game: "bgmi",
    energy: "balanced",
    community: "competitive",
    watchFit: ["loyal", "active"],
    humour: "low",
    toxicity: "low",
    skillFocus: "veryHigh",
    variety: false,
    isRising: true,
    growthTag: "Educational beast",
    note: "Teaches rotations, positioning and decision-making on stream."
  },
  {
    id: "flowRider",
    name: "FlowRider",
    game: "fifa",
    energy: "balanced",
    community: "wholesome",
    watchFit: ["lurker", "active"],
    humour: "medium",
    toxicity: "low",
    skillFocus: "medium",
    variety: false,
    isRising: false,
    growthTag: "",
    note: "Relaxed but competitive gameplay with banter and chill chat."
  },
  {
    id: "midnightMirth",
    name: "MidnightMirth",
    game: "variety",
    energy: "balanced",
    community: "chaotic",
    watchFit: ["lurker", "active"],
    humour: "high",
    toxicity: "medium",
    skillFocus: "low",
    variety: true,
    isRising: true,
    growthTag: "Variety comedy",
    note: "Tries random games, leans into humour over meta gameplay."
  },
  {
    id: "silentSniper",
    name: "SilentSniper",
    game: "valorant",
    energy: "chill",
    community: "competitive",
    watchFit: ["lurker"],
    humour: "low",
    toxicity: "low",
    skillFocus: "high",
    variety: false,
    isRising: false,
    growthTag: "",
    note: "Minimal talk, crisp aim, great for focused viewers."
  },
  {
    id: "familySquad",
    name: "FamilySquad",
    game: "bgmi",
    energy: "balanced",
    community: "wholesome",
    watchFit: ["loyal", "active"],
    humour: "medium",
    toxicity: "low",
    skillFocus: "medium",
    variety: false,
    isRising: false,
    growthTag: "",
    note: "Family-friendly vibes, regular viewers know each other by name."
  },
  {
    id: "clutchQueen",
    name: "ClutchQueen",
    game: "valorant",
    energy: "high",
    community: "competitive",
    watchFit: ["active", "loyal"],
    humour: "medium",
    toxicity: "low",
    skillFocus: "veryHigh",
    variety: false,
    isRising: true,
    growthTag: "Rising Valorant star",
    note: "High-skill aim, shotcalling, and hype moments with low toxicity."
  },
  {
    id: "nostalgiaNerd",
    name: "NostalgiaNerd",
    game: "variety",
    energy: "chill",
    community: "wholesome",
    watchFit: ["lurker", "loyal"],
    humour: "medium",
    toxicity: "low",
    skillFocus: "low",
    variety: true,
    isRising: false,
    growthTag: "",
    note: "Plays retro / story games, slow-paced and conversation-driven."
  }
];

// Global state
let currentMood = null;

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("matchBtn");
  btn.addEventListener("click", handleMatch);

  // Mood cards
  const moodCards = document.querySelectorAll(".mood-card");
  moodCards.forEach(card => {
    card.addEventListener("click", () => {
      moodCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      currentMood = card.dataset.mood || null;
      // apply presets
      document.getElementById("energy").value = card.dataset.energy;
      document.getElementById("community").value = card.dataset.community;
      document.getElementById("watchStyle").value = card.dataset.watch;
    });
  });
});

// Main handler
function handleMatch() {
  const game = document.getElementById("games").value;
  const energy = document.getElementById("energy").value;
  const community = document.getElementById("community").value;
  const watchStyle = document.getElementById("watchStyle").value;

  const focus = document.getElementById("qFocus").value;
  const context = document.getElementById("qContext").value;
  const spice = document.getElementById("qSpice").value;

  const viewerProfile = buildViewerProfile({
    game,
    energy,
    community,
    watchStyle,
    focus,
    context,
    spice,
    mood: currentMood
  });

  const scoredCreators = scoreCreators(viewerProfile);

  renderPersona(viewerProfile);
  renderRising(viewerProfile, scoredCreators);
  renderMatches(scoredCreators);

  document.getElementById("emptyState").classList.add("hidden");
  document.getElementById("resultsWrapper").classList.remove("hidden");
}

// Build viewer persona object
function buildViewerProfile(input) {
  let personaKey = "balancedChiller";
  let title = "The Balanced Watcher";
  let description = "You like a mix of entertainment, decent gameplay and a community that feels alive but not overwhelming.";

  if (input.focus === "entertainment" && input.context === "background" && input.spice !== "low") {
    personaKey = "bgFun";
    title = "The Background Binger";
    description = "You love having a fun stream running while you do other things — clips, memes and chaos keep you hooked.";
  } else if (input.focus === "skill" && input.context === "lockedIn") {
    personaKey = "skillGrinder";
    title = "The Skill Grinder";
    description = "You care about crisp gameplay, learning new tricks and watching creators who take their game seriously.";
  } else if (input.focus === "community" && input.watchStyle === "loyal") {
    personaKey = "loyalFan";
    title = "The Loyal Regular";
    description = "You want a creator and community you can stick with, where people remember your name and presence.";
  } else if (input.focus === "entertainment" && input.spice === "low") {
    personaKey = "chillFun";
    title = "The Chill & Fun Seeker";
    description = "You’re here to unwind, smile and relax — low drama, good vibes, and creators who don’t take things too seriously.";
  }

  const tags = [];

  if (input.energy === "chill") tags.push("Prefers chill streams");
  if (input.energy === "high") tags.push("Feeds off high energy");
  if (input.community === "wholesome") tags.push("Likes positive communities");
  if (input.community === "chaotic") tags.push("Enjoys spammy, high-velocity chat");
  if (input.community === "competitive") tags.push("Wants tryhard / ranked focused play");
  if (input.watchStyle === "lurker") tags.push("Mostly watches silently");
  if (input.watchStyle === "active") tags.push("Chats and engages often");
  if (input.watchStyle === "loyal") tags.push("Sticks with creators long term");

  return {
    ...input,
    personaKey,
    title,
    description,
    tags
  };
}

// Score creators based on viewer profile
function scoreCreators(viewer) {
  return CREATORS.map(c => {
    let overall = 0;
    let communityScore = 0;

    // Game match
    if (viewer.game === "any") {
      overall += 10;
    } else if (viewer.game === c.game || (viewer.game === "variety" && c.variety)) {
      overall += 30;
    }

    // Energy
    if (viewer.energy === c.energy) {
      overall += 20;
    } else if ((viewer.energy === "balanced" && c.energy !== "high") || (viewer.energy === "chill" && c.energy === "balanced")) {
      overall += 10;
    }

    // Community vibe
    if (viewer.community === c.community) {
      overall += 20;
      communityScore += 40;
    } else {
      // partial compatibility
      if (viewer.community === "wholesome" && c.toxicity === "low") {
        overall += 8;
        communityScore += 20;
      }
      if (viewer.community === "competitive" && c.community === "competitive") {
        overall += 12;
        communityScore += 30;
      }
      if (viewer.community === "chaotic" && c.community === "chaotic") {
        overall += 12;
        communityScore += 30;
      }
    }

    // Watch style fit
    if (c.watchFit.includes(viewer.watchStyle)) {
      overall += 16;
    }

    // Spice / toxicity tolerance
    if (viewer.spice === "low" && c.toxicity === "low") {
      overall += 10;
      communityScore += 10;
    } else if (viewer.spice === "medium" && c.toxicity !== "veryHigh") {
      overall += 6;
    } else if (viewer.spice === "high" && (c.toxicity === "high" || c.community === "chaotic")) {
      overall += 8;
      communityScore += 10;
    }

    // Focus
    if (viewer.focus === "skill") {
      if (c.skillFocus === "veryHigh") {
        overall += 18;
      } else if (c.skillFocus === "high") {
        overall += 12;
      }
    } else if (viewer.focus === "entertainment" && c.humour === "high") {
      overall += 14;
    } else if (viewer.focus === "community" && c.community === "wholesome") {
      overall += 10;
      communityScore += 10;
    }

    // Mood special boosts
    if (viewer.mood === "chillFun") {
      if (c.energy !== "high" && c.toxicity === "low") overall += 8;
    }
    if (viewer.mood === "sweaty") {
      if (c.skillFocus === "veryHigh" || (c.skillFocus === "high" && c.community === "competitive")) overall += 10;
    }
    if (viewer.mood === "bgFun") {
      if (c.variety || c.humour === "high") overall += 10;
    }
    if (viewer.mood === "loyalFan") {
      if (c.community === "wholesome" || c.watchFit.includes("loyal")) overall += 10;
    }

    // Normalise / clamp scores
    const overallPct = clamp(Math.round(overall), 20, 99);
    const communityPct = clamp(Math.round(communityScore || overallPct - 10), 15, 98);

    return {
      ...c,
      overallPct,
      communityPct
    };
  }).sort((a, b) => b.overallPct - a.overallPct);
}

// Render persona summary
function renderPersona(viewer) {
  const container = document.getElementById("personaSummary");
  container.innerHTML = `
    <div class="persona-title">${viewer.title}</div>
    <div>${viewer.description}</div>
    <div class="persona-tags">
      ${viewer.tags.map(t => `<span class="persona-pill">${t}</span>`).join("")}
    </div>
  `;
}

// Render rising creators radar
function renderRising(viewer, scoredCreators) {
  const container = document.getElementById("risingList");
  container.innerHTML = "";

  const rising = scoredCreators
    .filter(c => c.isRising)
    .slice(0, 4);

  if (!rising.length) {
    container.innerHTML = `<div class="rising-card"><div class="rising-meta">No rising creators modelled in this demo yet.</div></div>`;
    return;
  }

  rising.forEach(c => {
    const el = document.createElement("div");
    el.className = "rising-card";
    el.innerHTML = `
      <div class="rising-header">
        <span class="rising-name">${c.name}</span>
        <span class="rising-tag">${c.growthTag || "Rising creator"}</span>
      </div>
      <div class="rising-meta">
        ${c.game.toUpperCase()} • ${titleCase(c.energy)} • ${titleCase(c.community)}<br/>
        Match: ${c.overallPct}% • Community: ${c.communityPct}%
      </div>
    `;
    container.appendChild(el);
  });
}

// Render matches
function renderMatches(scoredCreators) {
  const container = document.getElementById("matchList");
  container.innerHTML = "";

  const top = scoredCreators.slice(0, 5);
  top.forEach(c => {
    const card = document.createElement("div");
    card.className = "creator-card";

    const matchLevel = c.overallPct >= 80 ? "high" : c.overallPct >= 60 ? "medium" : "low";
    const dnaTags = [
      titleCase(c.energy) + " energy",
      c.community === "wholesome" ? "Positive chat" :
      c.community === "chaotic" ? "Spam-heavy chat" :
      "Ranked / tryhard lobby",
      c.humour === "high" ? "High humour" : c.humour === "medium" ? "Some jokes" : "Low chatter",
      c.skillFocus === "veryHigh" ? "Pro-level skill focus" :
      c.skillFocus === "high" ? "Above-average skill" :
      c.skillFocus === "medium" ? "Decent gameplay" : "Gameplay is secondary"
    ];

    card.innerHTML = `
      <div class="creator-main">
        <div class="creator-heading">
          <div class="creator-name">${c.name}</div>
          <div class="creator-game">${c.game === "variety" ? "Variety" : c.game.toUpperCase()}</div>
        </div>
        <div class="creator-tags">
          ${dnaTags.map(t => `<span class="tag-pill">${t}</span>`).join("")}
        </div>
        <div class="creator-note">${c.note}</div>
      </div>
      <div class="creator-side">
        <div>
          <div class="score-row">
            <div class="score-label">
              <span>Overall match</span>
              <span class="score-value">${c.overallPct}%</span>
            </div>
            <div class="score-bar">
              <div class="score-fill overall"></div>
            </div>
          </div>
          <div class="score-row">
            <div class="score-label">
              <span>Community match</span>
              <span class="score-value">${c.communityPct}%</span>
            </div>
            <div class="score-bar">
              <div class="score-fill community"></div>
            </div>
          </div>
        </div>
        <div>
          <span class="match-badge ${matchLevel}">
            ${matchEmoji(matchLevel)} ${badgeCopy(matchLevel)}
          </span>
        </div>
      </div>
    `;

    container.appendChild(card);

    // animate bars after DOM insert
    const fills = card.querySelectorAll(".score-fill");
    requestAnimationFrame(() => {
      fills[0].style.width = c.overallPct + "%";
      fills[1].style.width = c.communityPct + "%";
    });
  });
}

// Helpers
function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}

function titleCase(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function matchEmoji(level) {
  if (level === "high") return "🟢";
  if (level === "medium") return "🟡";
  return "🟠";
}

function badgeCopy(level) {
  if (level === "high") return "Super strong match";
  if (level === "medium") return "Good match";
  return "Niche but interesting";
}
