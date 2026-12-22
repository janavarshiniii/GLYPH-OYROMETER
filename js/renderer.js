// Canvas Renderer for GLYPH PYROMETER (G1266)
class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.time = 0;
  }

  render(state, dt) {
    this.time += dt;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.save();
    // 1. Atmospheric Desert Sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    skyGrad.addColorStop(0, '#071124');
    skyGrad.addColorStop(0.55, '#122645');
    skyGrad.addColorStop(1, '#2a201b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // Distant Sun/Moon Halo
    const camX = state.camera.x;
    const camY = state.camera.y;
    const sunX = w * 0.72 - camX * 0.04;
    const sunY = h * 0.24 - camY * 0.03;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 170);
    sunGrad.addColorStop(0, 'rgba(245, 185, 66, 0.45)');
    sunGrad.addColorStop(0.4, 'rgba(255, 107, 43, 0.16)');
    sunGrad.addColorStop(1, 'rgba(255, 107, 43, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 170, 0, Math.PI * 2);
    ctx.fill();

    // Parallax Distant Pyramids & Monoliths
    this.drawParallax(ctx, w, h, camX);

    // Animated Desert Winds
    this.drawDesertWind(ctx, w, h);

    // Apply Camera + Screen Shake
    const shakeX = state.shake > 0 ? (Math.random() - 0.5) * state.shake : 0;
    const shakeY = state.shake > 0 ? (Math.random() - 0.5) * state.shake : 0;
    ctx.translate(-camX + shakeX, -camY + shakeY);

    const level = state.level;

    // 2. Energy Rails (tracks behind platforms)
    for (const rail of level.rails) {
      this.drawRailTrack(ctx, rail, state.obeliskMap, state.railConflicts);
    }

    // 3. Sandstone Platforms (including crumbling)
    for (const plat of level.platforms) {
      if (!plat.collapsed) {
        this.drawSandstone(ctx, plat);
      }
    }

    // 4. Moving Rail Platforms & Moving Obstacles
    for (const rail of level.rails) {
      this.drawRailPlatform(ctx, rail, state.obeliskMap, state.railConflicts);
    }
    if (level.obstacles) {
      for (const obs of level.obstacles) {
        this.drawObstacle(ctx, obs);
      }
    }

    // 5. Thermal Gates & Beams
    for (const gate of level.gates) {
      const isOpen = this.isObeliskActive(state.obeliskMap, gate.obeliskId, gate.invert);
      if (!isOpen) this.drawGate(ctx, gate);
    }
    for (const beam of level.beams) {
      const isOff = this.isObeliskActive(state.obeliskMap, beam.obeliskId, beam.invert);
      if (!isOff) this.drawBeam(ctx, beam);
    }

    // 6. Glyph Obelisks & Thermal Nodes
    for (const ob of level.obelisks) {
      const near = Math.hypot(state.player.x + state.player.w / 2 - ob.x, state.player.y + state.player.h / 2 - ob.y) < 85;
      this.drawObelisk(ctx, ob, near);
    }
    if (level.nodes) {
      for (const node of level.nodes) {
        this.drawNode(ctx, node, state.selectedNodeId === node.id);
      }
    }

    // 7. Exit Sun Gate Portal
    this.drawPortal(ctx, level.portal, state.portalUnlocked);

    // 8. Molten Kiln Lava
    for (const lava of level.lava) {
      this.drawLava(ctx, lava);
    }

    // 9. Particles
    for (const p of state.particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 10. Player & Thermal Pulse Ring
    if (state.pulseRing.active) {
      ctx.strokeStyle = `rgba(45, 226, 230, ${state.pulseRing.alpha})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(state.pulseRing.x, state.pulseRing.y, state.pulseRing.radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    this.drawPlayer(ctx, state.player);

    // Floating Feedback Popups
    if (state.popups) {
      for (const pop of state.popups) {
        ctx.globalAlpha = Math.max(0, pop.life / pop.maxLife);
        ctx.fillStyle = pop.color;
        ctx.font = 'bold 13px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;
    }

    // Dynamic Lighting: Player Pyrometer Staff Glow
    const staffX = state.player.x + state.player.w / 2 + state.player.facing * 12;
    const staffY = state.player.y + 8;
    const staffGlow = ctx.createRadialGradient(staffX, staffY, 4, staffX, staffY, 95);
    staffGlow.addColorStop(0, 'rgba(255, 140, 40, 0.25)');
    staffGlow.addColorStop(1, 'rgba(255, 140, 40, 0)');
    ctx.fillStyle = staffGlow;
    ctx.beginPath();
    ctx.arc(staffX, staffY, 95, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Critical Temperature Screen Warning Vignette
    if (state.temperature >= 850) {
      const pulse = 0.15 + 0.15 * Math.sin(this.time * 8);
      ctx.fillStyle = `rgba(255, 50, 30, ${pulse})`;
      ctx.fillRect(0, 0, w, h);
    }

    // Tutorial Hint & Adjustments Counter
    if (level.tutorialHint) {
      ctx.fillStyle = 'rgba(9, 19, 38, 0.78)';
      ctx.fillRect(w / 2 - 280, h - 48, 560, 32);
      ctx.strokeStyle = 'rgba(45, 226, 230, 0.45)';
      ctx.strokeRect(w / 2 - 280, h - 48, 560, 32);
      ctx.fillStyle = '#2de2e6';
      ctx.font = 'bold 12px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(level.tutorialHint, w / 2, h - 28);
    }
    if (state.adjustmentsLeft !== null) {
      ctx.fillStyle = 'rgba(9, 19, 38, 0.78)';
      ctx.fillRect(24, h - 48, 190, 32);
      ctx.fillStyle = state.adjustmentsLeft <= 5 ? '#ff4438' : '#f5b942';
      ctx.font = 'bold 12px Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(`ADJUSTMENTS LEFT: ${state.adjustmentsLeft}`, 36, h - 28);
    }
  }

  isObeliskActive(map, id, invert) {
    const val = !!map[id];
    return invert ? !val : val;
  }

  drawParallax(ctx, w, h, camX) {
    // Far monoliths
    ctx.fillStyle = '#0d1b33';
    for (let i = -1; i < 6; i++) {
      const px = i * 380 - (camX * 0.12) % 380;
      ctx.beginPath();
      ctx.moveTo(px, h);
      ctx.lineTo(px + 140, h - 220);
      ctx.lineTo(px + 280, h);
      ctx.closePath();
      ctx.fill();
    }
    // Mid dunes
    ctx.fillStyle = '#182438';
    for (let i = -1; i < 6; i++) {
      const dx = i * 440 - (camX * 0.25) % 440;
      ctx.beginPath();
      ctx.moveTo(dx, h);
      ctx.quadraticCurveTo(dx + 220, h - 130, dx + 440, h);
      ctx.fill();
    }
  }

  drawSandstone(ctx, p) {
    const isCrumbling = p.type === 'crumbling';
    const shakeX = isCrumbling && p.crumbleTimer > 0 ? (Math.random() - 0.5) * 4 : 0;
    const x = p.x + shakeX;
    const y = p.y;

    const grad = ctx.createLinearGradient(x, y, x, y + p.h);
    grad.addColorStop(0, isCrumbling ? '#c88c4b' : '#d8a657');
    grad.addColorStop(0.2, isCrumbling ? '#9a6128' : '#b8823c');
    grad.addColorStop(1, '#6e471c');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, p.w, p.h);

    // Top highlight bevel
    ctx.fillStyle = isCrumbling ? '#ff9f43' : '#f2c97d';
    ctx.fillRect(x, y, p.w, 4);

    // Ancient block seams
    ctx.strokeStyle = 'rgba(46, 26, 8, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, p.w, p.h);

    const step = 64;
    ctx.beginPath();
    for (let bx = x + step; bx < x + p.w; bx += step) {
      ctx.moveTo(bx, y);
      ctx.lineTo(bx, y + Math.min(p.h, 36));
    }
    if (isCrumbling) {
      // Cracks on collapsing platforms
      ctx.moveTo(x + p.w * 0.3, y);
      ctx.lineTo(x + p.w * 0.4, y + p.h * 0.6);
      ctx.moveTo(x + p.w * 0.7, y + p.h);
      ctx.lineTo(x + p.w * 0.6, y + p.h * 0.4);
    }
    ctx.stroke();
  }

  drawDesertWind(ctx, w, h) {
    ctx.strokeStyle = 'rgba(245, 210, 150, 0.12)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 10; i++) {
      const y = ((i * 97 + this.time * 12) % h);
      const x = ((this.time * (140 + i * 25) + i * 230) % (w + 200)) - 150;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 90 + (i % 3) * 30, y - 4);
      ctx.stroke();
    }
  }

  drawObstacle(ctx, obs) {
    const cx = obs.x1 + (obs.x2 - obs.x1) * obs.progress + obs.w / 2;
    const cy = obs.y1 + (obs.y2 - obs.y1) * obs.progress + obs.h / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.time * 4);

    ctx.fillStyle = '#ff4438';
    ctx.fillRect(-obs.w / 2, -obs.h / 2, obs.w, obs.h);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 2;
    ctx.strokeRect(-obs.w / 2, -obs.h / 2, obs.w, obs.h);
    ctx.restore();
  }

  drawNode(ctx, node, isSelected) {
    const colorMap = {
      cyan: '#2de2e6',
      orange: '#ff6b2b',
      gold: '#f5b942'
    };
    const col = colorMap[node.color] || '#2de2e6';
    const aligned = node.rotation === node.targetRotation;

    ctx.save();
    ctx.translate(node.x, node.y);

    // Glow halo
    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, 32);
    grad.addColorStop(0, col);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Selection or alignment ring
    if (isSelected) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.stroke();
    } else if (aligned && node.railId) {
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Rotate inner glyph
    ctx.rotate((node.rotation * Math.PI) / 180);
    ctx.fillStyle = '#10213e';
    ctx.strokeStyle = col;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Direction pointer inside node
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.lineTo(6, 4);
    ctx.lineTo(-6, 4);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  drawRailTrack(ctx, r, obMap, railConflicts) {
    const conflict = railConflicts && railConflicts[r.id];
    const active = !r.obeliskId || !!obMap[r.obeliskId];
    if (conflict) {
      ctx.strokeStyle = Math.sin(this.time * 16) > 0 ? '#ff4438' : '#ffae00';
    } else {
      ctx.strokeStyle = active ? 'rgba(45, 226, 230, 0.65)' : 'rgba(100, 120, 150, 0.35)';
    }
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(r.x1 + r.w / 2, r.y1 + r.h / 2);
    ctx.lineTo(r.x2 + r.w / 2, r.y2 + r.h / 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  drawRailPlatform(ctx, r, obMap, railConflicts) {
    const conflict = railConflicts && railConflicts[r.id];
    const active = !r.obeliskId || !!obMap[r.obeliskId];
    const cx = r.x1 + (r.x2 - r.x1) * r.progress;
    const cy = r.y1 + (r.y2 - r.y1) * r.progress;

    ctx.fillStyle = conflict ? '#5a1a1a' : '#243b55';
    ctx.fillRect(cx, cy, r.w, r.h);

    ctx.fillStyle = conflict ? '#ff4438' : (active ? '#2de2e6' : '#586e85');
    ctx.fillRect(cx + 4, cy + 4, r.w - 8, 4);

    ctx.strokeStyle = conflict ? '#ffae00' : (active ? '#f5b942' : '#3a4b61');
    ctx.lineWidth = 2;
    ctx.strokeRect(cx, cy, r.w, r.h);
  }

  drawGate(ctx, g) {
    ctx.fillStyle = 'rgba(255, 107, 43, 0.28)';
    ctx.fillRect(g.x, g.y, g.w, g.h);
    ctx.strokeStyle = '#ff6b2b';
    ctx.lineWidth = 3;
    ctx.strokeRect(g.x, g.y, g.w, g.h);

    // Thermal bars
    ctx.fillStyle = '#f5b942';
    for (let y = g.y + 12; y < g.y + g.h - 8; y += 22) {
      ctx.fillRect(g.x + 4, y, g.w - 8, 4);
    }
  }

  drawBeam(ctx, b) {
    const pulse = 0.65 + 0.35 * Math.sin(this.time * 10);
    ctx.fillStyle = `rgba(255, 68, 56, ${0.35 * pulse})`;
    ctx.fillRect(b.x - 4, b.y, b.w + 8, b.h);
    ctx.fillStyle = `rgba(255, 190, 90, ${0.9 * pulse})`;
    ctx.fillRect(b.x + 4, b.y, b.w - 8, b.h);
  }

  drawObelisk(ctx, ob, near) {
    const w = 34;
    const h = 70;
    const x = ob.x - w / 2;
    const y = ob.y - h / 2;

    // Glow halo
    const glowColor = ob.active ? 'rgba(255, 140, 40, 0.45)' : 'rgba(45, 226, 230, 0.25)';
    const grad = ctx.createRadialGradient(ob.x, ob.y - 10, 4, ob.x, ob.y - 10, 56);
    grad.addColorStop(0, glowColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(ob.x, ob.y - 10, 56, 0, Math.PI * 2);
    ctx.fill();

    // Stone body
    ctx.fillStyle = '#2d3e57';
    ctx.beginPath();
    ctx.moveTo(x + 4, y + h);
    ctx.lineTo(x + 8, y + 14);
    ctx.lineTo(ob.x, y);
    ctx.lineTo(x + w - 8, y + 14);
    ctx.lineTo(x + w - 4, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ob.active ? '#f5b942' : '#2de2e6';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Core Glyph Crystal
    ctx.fillStyle = ob.active ? '#ff9f1c' : '#2de2e6';
    ctx.beginPath();
    ctx.arc(ob.x, ob.y - 6, 7 + Math.sin(this.time * 4) * 1.2, 0, Math.PI * 2);
    ctx.fill();

    if (near) {
      ctx.fillStyle = '#f4efe6';
      ctx.font = 'bold 12px Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('[E] PULSE', ob.x, y - 12);
    }
  }

  drawPortal(ctx, p, unlocked) {
    const cx = p.x + p.w / 2;
    const cy = p.y + p.h / 2;

    // Archway
    ctx.fillStyle = '#9c6b30';
    ctx.fillRect(p.x - 8, p.y - 8, p.w + 16, p.h + 8);
    ctx.fillStyle = '#091326';
    ctx.fillRect(p.x, p.y, p.w, p.h);

    if (unlocked) {
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, p.w * 0.8);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.4, '#2de2e6');
      grad.addColorStop(1, 'rgba(245, 185, 66, 0.1)');
      ctx.fillStyle = grad;
      ctx.fillRect(p.x + 4, p.y + 4, p.w - 8, p.h - 4);
    } else {
      ctx.strokeStyle = 'rgba(245, 185, 66, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x + 6, p.y + 6, p.w - 12, p.h - 12);
    }
  }

  drawLava(ctx, l) {
    const grad = ctx.createLinearGradient(l.x, l.y, l.x, l.y + l.h);
    grad.addColorStop(0, '#ffae00');
    grad.addColorStop(0.35, '#ff5400');
    grad.addColorStop(1, '#8c1400');
    ctx.fillStyle = grad;
    ctx.fillRect(l.x, l.y, l.w, l.h);

    // Animated surface wave
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.moveTo(l.x, l.y + 4);
    for (let x = l.x; x <= l.x + l.w; x += 20) {
      const wy = l.y + Math.sin(x * 0.05 + this.time * 4) * 3;
      ctx.lineTo(x, wy);
    }
    ctx.lineTo(l.x + l.w, l.y + 8);
    ctx.lineTo(l.x, l.y + 8);
    ctx.closePath();
    ctx.fill();
  }

  drawPlayer(ctx, p) {
    ctx.save();
    const cx = p.x + p.w / 2;
    const cy = p.y + p.h / 2;
    ctx.translate(cx, cy);
    if (p.facing < 0) ctx.scale(-1, 1);

    // Subtle squash & stretch
    const scaleY = p.onGround ? 1 : 1.06;
    const scaleX = p.onGround ? 1 : 0.94;
    ctx.scale(scaleX, scaleY);

    // Cloak / Body
    ctx.fillStyle = '#1b3b6f';
    ctx.fillRect(-p.w / 2, -p.h / 2 + 8, p.w, p.h - 8);

    // Gold Trim
    ctx.fillStyle = '#f5b942';
    ctx.fillRect(-p.w / 2, -p.h / 2 + 8, p.w, 4);

    // Head / Hood
    ctx.fillStyle = '#274c77';
    ctx.fillRect(-p.w / 2 + 2, -p.h / 2, p.w - 4, 14);

    // Glowing Cyan Visor
    ctx.fillStyle = '#2de2e6';
    ctx.fillRect(0, -p.h / 2 + 4, p.w / 2 - 3, 5);

    // Pyrometer Staff
    ctx.strokeStyle = '#f5b942';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p.w / 2 - 2, 10);
    ctx.lineTo(p.w / 2 + 8, -12);
    ctx.stroke();

    ctx.fillStyle = '#ff6b2b';
    ctx.beginPath();
    ctx.arc(p.w / 2 + 8, -14, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

window.GameRenderer = GameRenderer;
