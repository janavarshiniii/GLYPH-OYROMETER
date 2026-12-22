// Main Game Engine & UI Controller for GLYPH PYROMETER (G1266)
(function () {
  const canvas = document.getElementById('game-canvas');
  const renderer = new window.GameRenderer(canvas);

  // UI Elements
  const screens = {
    menu: document.getElementById('screen-menu'),
    levels: document.getElementById('screen-levels'),
    instructions: document.getElementById('screen-instructions'),
    settings: document.getElementById('screen-settings'),
    pause: document.getElementById('screen-pause'),
    homeConfirm: document.getElementById('screen-home-confirm'),
    gameover: document.getElementById('screen-gameover'),
    victory: document.getElementById('screen-victory')
  };
  const hud = document.getElementById('hud');
  const hudLevel = document.getElementById('hud-level');
  const hudGlyphs = document.getElementById('hud-glyphs');
  const hudLevelName = document.getElementById('hud-level-name');
  const hudTime = document.getElementById('hud-time');
  const hudTemp = document.getElementById('hud-temp');
  const hudHpBar = document.getElementById('hud-hp-bar');
  const hudEnergyBar = document.getElementById('hud-energy-bar');
  const hudScore = document.getElementById('hud-score');
  const levelGrid = document.getElementById('level-grid');

  // Settings
  const settings = {
    sfx: true,
    volume: 0.7,
    shake: true,
    particles: true
  };

  let unlockedLevel = parseInt(localStorage.getItem('gp_unlocked') || '1', 10);
  let progressData = JSON.parse(localStorage.getItem('gp_progress') || '{}');
  let currentLevelIdx = 0;
  let gameState = 'MENU'; // MENU, PLAYING, PAUSED, GAMEOVER, VICTORY
  let keys = {};
  let lastTime = 0;

  let state = {
    level: null,
    obeliskMap: {},
    railConflicts: {},
    selectedNodeId: null,
    draggingNode: null,
    temperature: 420,
    windForce: 0,
    adjustmentsLeft: null,
    score: 0,
    popups: [],
    portalUnlocked: false,
    elapsed: 0,
    shake: 0,
    particles: [],
    pulseRing: { active: false, x: 0, y: 0, radius: 0, alpha: 0 },
    camera: { x: 0, y: 0 },
    player: {
      x: 0, y: 0, w: 28, h: 42,
      vx: 0, vy: 0,
      facing: 1,
      onGround: false,
      coyoteTimer: 0,
      jumpBuffer: 0,
      dashTimer: 0,
      dashCooldown: 0,
      hp: 100,
      energy: 100,
      invuln: 0
    }
  };

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.add('hidden'));
    if (name && screens[name]) {
      screens[name].classList.remove('hidden');
    }
    hud.classList.toggle('hidden', gameState !== 'PLAYING');
  }

  function renderLevelSelect() {
    levelGrid.innerHTML = '';
    window.LEVELS.forEach((lvl, idx) => {
      const locked = idx + 1 > unlockedLevel;
      const prog = progressData[lvl.id] || { stars: 0, bestScore: 0 };
      const starStr = '★'.repeat(prog.stars) + '☆'.repeat(3 - prog.stars);
      const card = document.createElement('div');
      card.className = `level-card${locked ? ' locked' : ''}`;
      card.innerHTML = `
        <div class="level-num">0${lvl.id}</div>
        <div class="level-name">${lvl.name}</div>
        <div class="level-diff">${locked ? 'LOCKED' : lvl.difficulty}</div>
        <div style="color:#f5b942;font-size:0.85rem;margin-top:4px;">${locked ? '' : starStr}</div>
      `;
      if (!locked) {
        card.addEventListener('click', () => {
          window.soundManager.playClick();
          startLevel(idx);
        });
      }
      levelGrid.appendChild(card);
    });
  }

  function startLevel(idx) {
    currentLevelIdx = idx;
    const template = window.LEVELS[idx];
    // Deep clone level state
    state.level = JSON.parse(JSON.stringify(template));
    state.level.nodes = state.level.nodes || [];
    state.level.obstacles = state.level.obstacles || [];
    state.obeliskMap = {};
    state.railConflicts = {};
    state.selectedNodeId = null;
    state.draggingNode = null;
    state.temperature = state.level.baseTemp || 420;
    state.windForce = 0;
    state.adjustmentsLeft = state.level.maxAdjustments ?? null;
    state.score = 0;
    state.popups = [];
    window.soundManager.startMusic();
    state.level.obelisks.forEach(o => {
      state.obeliskMap[o.id] = o.active;
    });
    state.portalUnlocked = false;
    state.elapsed = 0;
    state.shake = 0;
    state.particles = [];
    state.pulseRing = { active: false, x: 0, y: 0, radius: 0, alpha: 0 };

    state.player = {
      x: state.level.spawn.x,
      y: state.level.spawn.y,
      w: 28,
      h: 42,
      vx: 0,
      vy: 0,
      facing: 1,
      onGround: false,
      coyoteTimer: 0,
      jumpBuffer: 0,
      dashTimer: 0,
      dashCooldown: 0,
      hp: 100,
      energy: 100,
      invuln: 0
    };

    state.camera.x = Math.max(0, state.player.x - canvas.width / 2);
    state.camera.y = Math.max(0, state.player.y - canvas.height / 2);

    gameState = 'PLAYING';
    showScreen(null);
    updateHUD();
  }

  function updateHUD() {
    const lvl = state.level;
    hudLevel.textContent = `0${lvl.id} / 0${window.LEVELS.length}`;
    hudLevelName.textContent = lvl.name;
    const activeCount = lvl.obelisks.filter(o => o.isCore && o.active).length;
    const totalCore = lvl.obelisks.filter(o => o.isCore).length;
    hudGlyphs.textContent = `${activeCount} / ${totalCore}`;
    if (lvl.timeLimit) {
      const rem = Math.max(0, lvl.timeLimit - state.elapsed);
      hudTime.textContent = formatTime(rem);
    } else {
      hudTime.textContent = formatTime(state.elapsed);
    }
    const tempVal = Math.round(state.temperature);
    hudTemp.textContent = `${tempVal}°C`;
    hudTemp.classList.remove('temp-warn', 'temp-crit');
    if (tempVal >= 880) hudTemp.classList.add('temp-crit');
    else if (tempVal >= 750) hudTemp.classList.add('temp-warn');
    hudHpBar.style.width = `${Math.max(0, state.player.hp)}%`;
    hudEnergyBar.style.width = `${Math.max(0, state.player.energy)}%`;
    hudScore.textContent = state.score;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function addPopup(x, y, text, color = '#f5b942') {
    state.popups.push({ x, y, text, color, life: 1.0, maxLife: 1.0 });
  }

  function triggerPulse() {
    if (gameState !== 'PLAYING') return;
    const p = state.player;
    if (p.energy < 20) {
      addPopup(p.x, p.y - 10, 'LOW ENERGY', '#ff4438');
      return;
    }
    p.energy = Math.max(0, p.energy - 20);
    const cx = p.x + p.w / 2;
    const cy = p.y + p.h / 2;

    state.pulseRing = { active: true, x: cx, y: cy, radius: 12, alpha: 1 };
    window.soundManager.playPulse();

    let hitAny = false;
    for (const ob of state.level.obelisks) {
      const dist = Math.hypot(cx - ob.x, cy - ob.y);
      if (dist < 95) {
        ob.active = !ob.active;
        state.obeliskMap[ob.id] = ob.active;
        hitAny = true;
        spawnParticles(ob.x, ob.y - 10, ob.active ? '#f5b942' : '#2de2e6', 16);
      }
    }

    if (hitAny) {
      window.soundManager.playObelisk();
      state.score += 250;
      addPopup(cx, cy - 20, '+250 OBELISK', '#2de2e6');
      if (settings.shake) state.shake = 6;
      const allCore = state.level.obelisks.filter(o => o.isCore).every(o => o.active);
      if (allCore && !state.portalUnlocked) {
        state.portalUnlocked = true;
        window.soundManager.playPortalOpen();
        const port = state.level.portal;
        spawnParticles(port.x + port.w / 2, port.y + port.h / 2, '#2de2e6', 28);
      }
      updateHUD();
    }
  }

  function spawnParticles(x, y, color, count) {
    if (!settings.particles) count = Math.ceil(count / 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * 140;
      state.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 30,
        size: 2 + Math.random() * 3,
        color,
        life: 0.4 + Math.random() * 0.4,
        maxLife: 0.8
      });
    }
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function evaluateRailsAndTemp(dt) {
    state.railConflicts = {};
    const railNodes = {};
    let hasConflict = false;
    let allAligned = state.level.nodes.length > 0;

    for (const n of state.level.nodes) {
      if (n.railId) {
        if (!railNodes[n.railId]) railNodes[n.railId] = [];
        if (railNodes[n.railId].includes(n.color)) {
          state.railConflicts[n.railId] = true;
          hasConflict = true;
        }
        railNodes[n.railId].push(n.color);
      }
      const rail = state.level.rails.find(r => r.id === n.railId);
      if (!rail || rail.expectedColor !== n.color || n.rotation !== n.targetRotation) {
        allAligned = false;
      }
    }

    const base = state.level.baseTemp || 420;
    if (hasConflict) {
      state.temperature += 24 * dt;
    } else if (allAligned) {
      state.temperature = Math.max(base, state.temperature - 32 * dt);
    } else {
      state.temperature += 3 * dt;
    }
    updateHUD();
  }

  function update(dt) {
    if (gameState !== 'PLAYING') return;
    state.elapsed += dt;
    if (state.level.timeLimit && state.elapsed >= state.level.timeLimit) {
      window.soundManager.playDeath();
      gameState = 'GAMEOVER';
      showScreen('gameover');
      return;
    }

    // Wind system (gentle, fair push)
    const wm = state.level.windMode || 'none';
    if (wm === 'none') state.windForce = 0;
    else if (wm === 'periodic') state.windForce = Math.sin(state.elapsed * 0.7) > 0.3 ? 40 : 0;
    else if (wm === 'shifting') state.windForce = Math.sin(state.elapsed * 0.5) * 50;
    else if (wm === 'rapid') state.windForce = Math.sin(state.elapsed * 1.2) * 70;

    // Malfunctioning nodes
    for (const n of state.level.nodes) {
      if (n.malfunction) {
        n.malfunctioning = (state.elapsed % 7) > 5.5;
      }
    }

    evaluateRailsAndTemp(dt);

    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 24);

    // Pulse ring animation
    if (state.pulseRing.active) {
      state.pulseRing.radius += dt * 320;
      state.pulseRing.alpha -= dt * 2.8;
      if (state.pulseRing.alpha <= 0) state.pulseRing.active = false;
    }

    // Update popups
    for (let i = state.popups.length - 1; i >= 0; i--) {
      state.popups[i].y -= 28 * dt;
      state.popups[i].life -= dt;
      if (state.popups[i].life <= 0) state.popups.splice(i, 1);
    }

    // Regenerate player energy & tick invulnerability
    const p = state.player;
    p.energy = Math.min(100, p.energy + 22 * dt);
    if (p.invuln > 0) p.invuln -= dt;

    // Update particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }

    // Ambient lava embers
    if (settings.particles && Math.random() < 0.25) {
      for (const l of state.level.lava) {
        if (Math.random() < 0.4) {
          state.particles.push({
            x: l.x + Math.random() * l.w,
            y: l.y,
            vx: (Math.random() - 0.5) * 20,
            vy: -40 - Math.random() * 50,
            size: 2 + Math.random() * 2,
            color: '#ffae00',
            life: 0.7,
            maxLife: 0.7
          });
        }
      }
    }

    // Update moving energy rails
    const activeRailPlatforms = [];
    for (const r of state.level.rails) {
      const prevX = r.x1 + (r.x2 - r.x1) * r.progress;
      const prevY = r.y1 + (r.y2 - r.y1) * r.progress;
      const active = !r.obeliskId || !!state.obeliskMap[r.obeliskId];
      if (active) {
        if (r.dir === undefined) r.dir = 1;
        r.progress += r.dir * r.speed * dt;
        if (r.progress >= 1) { r.progress = 1; r.dir = -1; }
        if (r.progress <= 0) { r.progress = 0; r.dir = 1; }
      }
      const curX = r.x1 + (r.x2 - r.x1) * r.progress;
      const curY = r.y1 + (r.y2 - r.y1) * r.progress;
      activeRailPlatforms.push({
        x: curX, y: curY, w: r.w, h: r.h,
        dx: curX - prevX, dy: curY - prevY
      });
    }

    // Player Movement & Physics
    const moveLeft = keys['ArrowLeft'] || keys['KeyA'];
    const moveRight = keys['ArrowRight'] || keys['KeyD'];
    const jumpHeld = keys['ArrowUp'] || keys['KeyW'] || keys['Space'];

    if (p.dashCooldown > 0) p.dashCooldown -= dt;
    if (p.dashTimer > 0) {
      p.dashTimer -= dt;
      p.vy = 0;
    } else {
      const targetVx = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);
      if (targetVx !== 0) p.facing = targetVx;
      const speed = 310;
      const windPush = p.onGround ? 0 : state.windForce;
      p.vx += (targetVx * speed + windPush - p.vx) * Math.min(1, dt * 16);
      p.vy += 1350 * dt; // Gravity
      if (p.vy > 850) p.vy = 850;
    }

    if (p.coyoteTimer > 0) p.coyoteTimer -= dt;
    if (p.jumpBuffer > 0) p.jumpBuffer -= dt;

    if (p.jumpBuffer > 0 && p.coyoteTimer > 0) {
      p.vy = -580;
      p.onGround = false;
      p.coyoteTimer = 0;
      p.jumpBuffer = 0;
      window.soundManager.playJump();
      spawnParticles(p.x + p.w / 2, p.y + p.h, '#e5b869', 6);
    }

    // Variable jump height
    if (!jumpHeld && p.vy < -220) {
      p.vy += 1800 * dt;
    }

    // Update moving obstacles (fair speed)
    for (const obs of state.level.obstacles) {
      if (obs.dir === undefined) obs.dir = 1;
      obs.progress += obs.dir * obs.speed * 0.75 * dt;
      if (obs.progress >= 1) { obs.progress = 1; obs.dir = -1; }
      if (obs.progress <= 0) { obs.progress = 0; obs.dir = 1; }
    }

    // Update crumbling platforms (longer warning time)
    for (const plat of state.level.platforms) {
      if (plat.type === 'crumbling') {
        if (plat.collapsed) {
          plat.respawnTimer -= dt;
          if (plat.respawnTimer <= 0) {
            plat.collapsed = false;
            plat.crumbleTimer = 0;
          }
        } else if (plat.triggered) {
          plat.crumbleTimer += dt;
          if (plat.crumbleTimer >= 1.35) {
            plat.collapsed = true;
            plat.triggered = false;
            plat.respawnTimer = 2.2;
            spawnParticles(plat.x + plat.w / 2, plat.y + plat.h / 2, '#d8a657', 12);
          }
        }
      }
    }

    // Gather solid colliders
    const solids = [...state.level.platforms.filter(pl => !pl.collapsed), ...activeRailPlatforms];
    for (const g of state.level.gates) {
      const isOpen = g.invert ? !state.obeliskMap[g.obeliskId] : !!state.obeliskMap[g.obeliskId];
      if (!isOpen) solids.push(g);
    }

    // Horizontal move & collide
    p.x += p.vx * dt;
    if (p.x < 0) { p.x = 0; p.vx = 0; }
    if (p.x + p.w > state.level.width) { p.x = state.level.width - p.w; p.vx = 0; }

    for (const s of solids) {
      if (rectsOverlap(p, s)) {
        if (p.vx > 0) p.x = s.x - p.w;
        else if (p.vx < 0) p.x = s.x + s.w;
        p.vx = 0;
      }
    }

    // Vertical move & collide
    p.y += p.vy * dt;
    p.onGround = false;
    for (const s of solids) {
      if (rectsOverlap(p, s)) {
        if (p.vy > 0) {
          p.y = s.y - p.h;
          p.vy = 0;
          p.onGround = true;
          p.coyoteTimer = 0.1;
          if (s.dx) p.x += s.dx;
          if (s.type === 'crumbling') s.triggered = true;
        } else if (p.vy < 0) {
          p.y = s.y + s.h;
          p.vy = 0;
        }
      }
    }

    // Check Hazards (Lava, Beams, Moving Obstacles, Overheat, Fall out of bounds)
    let dead = p.y > state.level.height + 60 || state.temperature >= 1100;
    if (!dead) {
      for (const obs of state.level.obstacles) {
        const ox = obs.x1 + (obs.x2 - obs.x1) * obs.progress;
        const oy = obs.y1 + (obs.y2 - obs.y1) * obs.progress;
        if (rectsOverlap(p, { x: ox, y: oy, w: obs.w, h: obs.h })) { dead = true; break; }
      }
    }
    if (!dead) {
      for (const l of state.level.lava) {
        if (rectsOverlap(p, l)) { dead = true; break; }
      }
    }
    if (!dead) {
      for (const b of state.level.beams) {
        const isOff = b.invert ? !state.obeliskMap[b.obeliskId] : !!state.obeliskMap[b.obeliskId];
        if (!isOff && rectsOverlap(p, b)) { dead = true; break; }
      }
    }

    if (dead) {
      window.soundManager.playDeath();
      gameState = 'GAMEOVER';
      showScreen('gameover');
      return;
    }

    // Check Victory (Sun Gate)
    if (state.portalUnlocked && rectsOverlap(p, state.level.portal)) {
      window.soundManager.playVictory();
      const timeBonus = Math.max(0, Math.round(300 - state.elapsed * 2));
      const hpBonus = p.hp * 5;
      const finalScore = state.score + timeBonus + hpBonus;
      const stars = p.hp >= 80 && state.elapsed < 90 ? 3 : (p.hp >= 40 ? 2 : 1);

      const prev = progressData[state.level.id] || { stars: 0, bestScore: 0 };
      progressData[state.level.id] = {
        stars: Math.max(prev.stars, stars),
        bestScore: Math.max(prev.bestScore, finalScore)
      };
      localStorage.setItem('gp_progress', JSON.stringify(progressData));

      if (currentLevelIdx + 1 >= unlockedLevel && unlockedLevel < window.LEVELS.length) {
        unlockedLevel = currentLevelIdx + 2;
        localStorage.setItem('gp_unlocked', String(unlockedLevel));
      }
      document.getElementById('victory-score').textContent = finalScore;
      document.getElementById('victory-stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
      document.getElementById('victory-reward').textContent =
        stars === 3 ? 'REWARD: RADIANT SUNFORGE EMBLEM' : 'REWARD: SOLAR SHARD';
      document.getElementById('victory-time').textContent = formatTime(state.elapsed);
      document.getElementById('victory-glyphs').textContent = hudGlyphs.textContent;
      const nextBtn = document.getElementById('btn-next-level');
      nextBtn.style.display = currentLevelIdx + 1 < window.LEVELS.length ? 'block' : 'none';
      document.getElementById('victory-title').textContent =
        currentLevelIdx + 1 < window.LEVELS.length ? 'SUN GATE UNLOCKED' : 'ALL CHAMBERS CONQUERED';
      gameState = 'VICTORY';
      showScreen('victory');
      return;
    }

    // Smooth Camera Follow
    const targetCamX = Math.max(0, Math.min(state.level.width - canvas.width, p.x + p.w / 2 - canvas.width / 2));
    const targetCamY = Math.max(0, Math.min(state.level.height - canvas.height, p.y + p.h / 2 - canvas.height / 2));
    state.camera.x += (targetCamX - state.camera.x) * Math.min(1, dt * 8);
    state.camera.y += (targetCamY - state.camera.y) * Math.min(1, dt * 8);
  }

  function loop(timestamp) {
    const dt = Math.min(0.05, (timestamp - lastTime) / 1000 || 0.016);
    lastTime = timestamp;

    update(dt);
    if (state.level) {
      renderer.render(state, dt);
    } else {
      // Render atmospheric idle background on menu
      renderer.render({
        level: window.LEVELS[0],
        obeliskMap: {},
        portalUnlocked: false,
        shake: 0,
        particles: [],
        pulseRing: { active: false },
        camera: { x: 100, y: 120 },
        player: { x: -100, y: -100, w: 28, h: 42, facing: 1, onGround: true }
      }, dt);
    }

    requestAnimationFrame(loop);
  }

  // Input Listeners
  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
      state.player.jumpBuffer = 0.12;
    }
    if (e.code === 'KeyE' || e.code === 'KeyF') {
      triggerPulse();
    }
    if (e.code === 'KeyQ' && gameState === 'PLAYING') {
      let target = state.level.nodes.find(n => n.id === state.selectedNodeId);
      if (!target && state.level.nodes.length > 0) {
        const cx = state.player.x + state.player.w / 2;
        const cy = state.player.y + state.player.h / 2;
        target = state.level.nodes.reduce((best, n) =>
          Math.hypot(cx - n.x, cy - n.y) < Math.hypot(cx - best.x, cy - best.y) ? n : best
        );
      }
      if (target && !target.malfunctioning) {
        if (state.adjustmentsLeft !== null && state.adjustmentsLeft <= 0) return;
        if (state.adjustmentsLeft !== null) state.adjustmentsLeft--;
        target.rotation = (target.rotation + 90) % 360;
        state.selectedNodeId = target.id;
        window.soundManager.playClick();
        spawnParticles(target.x, target.y, '#2de2e6', 6);
      }
    }
    if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && gameState === 'PLAYING') {
      const p = state.player;
      if (p.dashCooldown <= 0 && p.energy >= 30) {
        p.energy -= 30;
        p.dashTimer = 0.14;
        p.dashCooldown = 0.65;
        p.vx = p.facing * 720;
        window.soundManager.playDash();
        spawnParticles(p.x + p.w / 2, p.y + p.h / 2, '#2de2e6', 10);
      }
    }
    if (e.code === 'KeyR' && gameState === 'PLAYING') {
      startLevel(currentLevelIdx);
    }
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (gameState === 'PLAYING') {
        gameState = 'PAUSED';
        showScreen('pause');
      } else if (gameState === 'PAUSED') {
        gameState = 'PLAYING';
        showScreen(null);
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
  });

  // Mouse Controls for Selecting & Moving Thermal Nodes
  canvas.addEventListener('mousedown', (e) => {
    if (gameState !== 'PLAYING') return;
    const rect = canvas.getBoundingClientRect();
    const wx = e.clientX - rect.left + state.camera.x;
    const wy = e.clientY - rect.top + state.camera.y;
    for (const node of state.level.nodes) {
      if (Math.hypot(wx - node.x, wy - node.y) < 30) {
        state.selectedNodeId = node.id;
        state.draggingNode = node;
        window.soundManager.playClick();
        break;
      }
    }
  });

  canvas.addEventListener('mousemove', (e) => {
    if (!state.draggingNode || gameState !== 'PLAYING') return;
    const rect = canvas.getBoundingClientRect();
    state.draggingNode.x = e.clientX - rect.left + state.camera.x;
    state.draggingNode.y = e.clientY - rect.top + state.camera.y;
  });

  canvas.addEventListener('mouseup', () => {
    if (!state.draggingNode) return;
    const node = state.draggingNode;
    node.railId = null;
    for (const r of state.level.rails) {
      const midX = (r.x1 + r.x2) / 2 + r.w / 2;
      const midY = (r.y1 + r.y2) / 2 + r.h / 2;
      if (Math.hypot(node.x - midX, node.y - midY) < 180) {
        node.railId = r.id || null;
        break;
      }
    }
    state.draggingNode = null;
  });

  // UI Button Bindings
  document.getElementById('btn-play').addEventListener('click', () => {
    window.soundManager.playClick();
    renderLevelSelect();
    showScreen('levels');
  });
  document.getElementById('btn-levels').addEventListener('click', () => {
    window.soundManager.playClick();
    renderLevelSelect();
    showScreen('levels');
  });
  document.getElementById('btn-instructions').addEventListener('click', () => {
    window.soundManager.playClick();
    showScreen('instructions');
  });
  document.getElementById('btn-settings').addEventListener('click', () => {
    window.soundManager.playClick();
    showScreen('settings');
  });

  document.getElementById('btn-levels-back').addEventListener('click', () => {
    window.soundManager.playClick();
    showScreen(gameState === 'PAUSED' ? 'pause' : 'menu');
  });
  document.getElementById('btn-instructions-back').addEventListener('click', () => {
    window.soundManager.playClick();
    showScreen('menu');
  });
  document.getElementById('btn-settings-back').addEventListener('click', () => {
    window.soundManager.playClick();
    showScreen('menu');
  });

  document.getElementById('btn-hud-home').addEventListener('click', () => {
    window.soundManager.playClick();
    if (gameState === 'PLAYING') {
      gameState = 'PAUSED';
      showScreen('homeConfirm');
    } else {
      gameState = 'MENU';
      showScreen('menu');
    }
  });
  document.getElementById('btn-home-continue').addEventListener('click', () => {
    window.soundManager.playClick();
    gameState = 'PLAYING';
    showScreen(null);
  });
  document.getElementById('btn-home-confirm').addEventListener('click', () => {
    window.soundManager.playClick();
    gameState = 'MENU';
    showScreen('menu');
  });

  document.getElementById('btn-hud-hint').addEventListener('click', () => {
    window.soundManager.playClick();
    if (gameState !== 'PLAYING') return;
    const cx = state.player.x + state.player.w / 2;
    const cy = state.player.y - 24;
    addPopup(cx, cy, 'MATCH NODE COLORS TO RAILS & PRESS [E] AT OBELISKS', '#2de2e6');
  });

  document.getElementById('btn-hud-restart').addEventListener('click', () => {
    window.soundManager.playClick();
    startLevel(currentLevelIdx);
  });
  document.getElementById('btn-hud-pause').addEventListener('click', () => {
    window.soundManager.playClick();
    gameState = 'PAUSED';
    showScreen('pause');
  });
  document.getElementById('btn-resume').addEventListener('click', () => {
    window.soundManager.playClick();
    gameState = 'PLAYING';
    showScreen(null);
  });
  document.getElementById('btn-restart-pause').addEventListener('click', () => {
    window.soundManager.playClick();
    startLevel(currentLevelIdx);
  });
  document.getElementById('btn-pause-levels').addEventListener('click', () => {
    window.soundManager.playClick();
    renderLevelSelect();
    showScreen('levels');
  });
  document.getElementById('btn-pause-menu').addEventListener('click', () => {
    window.soundManager.playClick();
    gameState = 'MENU';
    showScreen('menu');
  });

  document.getElementById('btn-retry').addEventListener('click', () => {
    window.soundManager.playClick();
    startLevel(currentLevelIdx);
  });
  document.getElementById('btn-gameover-levels').addEventListener('click', () => {
    window.soundManager.playClick();
    renderLevelSelect();
    showScreen('levels');
  });
  document.getElementById('btn-gameover-menu').addEventListener('click', () => {
    window.soundManager.playClick();
    gameState = 'MENU';
    showScreen('menu');
  });

  document.getElementById('btn-next-level').addEventListener('click', () => {
    window.soundManager.playClick();
    if (currentLevelIdx + 1 < window.LEVELS.length) {
      startLevel(currentLevelIdx + 1);
    }
  });
  document.getElementById('btn-victory-levels').addEventListener('click', () => {
    window.soundManager.playClick();
    renderLevelSelect();
    showScreen('levels');
  });
  document.getElementById('btn-victory-menu').addEventListener('click', () => {
    window.soundManager.playClick();
    gameState = 'MENU';
    showScreen('menu');
  });

  // Settings Bindings
  document.getElementById('setting-sfx').addEventListener('change', (e) => {
    settings.sfx = e.target.checked;
    window.soundManager.setEnabled(settings.sfx);
  });
  document.getElementById('setting-volume').addEventListener('input', (e) => {
    settings.volume = e.target.value / 100;
    window.soundManager.setVolume(settings.volume);
  });
  document.getElementById('setting-shake').addEventListener('change', (e) => {
    settings.shake = e.target.checked;
  });
  document.getElementById('setting-particles').addEventListener('change', (e) => {
    settings.particles = e.target.checked;
  });

  requestAnimationFrame(loop);
})();
