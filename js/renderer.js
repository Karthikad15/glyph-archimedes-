window.GA = window.GA || {};

window.GA.Renderer = (function () {
  const STARS = Array.from({ length: 95 }, () => ({
    x: Math.random() * 1200,
    y: Math.random() * 440,
    r: 0.6 + Math.random() * 1.7,
    phase: Math.random() * Math.PI * 2
  }));

  const CLOUDS = Array.from({ length: 7 }, (_, i) => ({
    x: i * 210 + Math.random() * 80,
    y: 75 + (i % 3) * 65 + Math.random() * 20,
    w: 150 + Math.random() * 110,
    h: 26 + Math.random() * 16,
    speed: 6 + Math.random() * 8,
    alpha: 0.14 + Math.random() * 0.12
  }));

  const MOTES = Array.from({ length: 42 }, () => ({
    x: Math.random() * 1200,
    y: Math.random() * 720,
    r: 1 + Math.random() * 2,
    vy: -8 - Math.random() * 14,
    phase: Math.random() * Math.PI * 2,
    isCyan: Math.random() > 0.45
  }));

  function drawBackground(ctx, width, height, time) {
    // 1. Navy -> Purple -> Pink Twilight Sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, '#090d24');
    skyGrad.addColorStop(0.38, '#231347');
    skyGrad.addColorStop(0.72, '#5a2161');
    skyGrad.addColorStop(1, '#a84466');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Twinkling Stars
    for (let i = 0; i < STARS.length; i++) {
      const s = STARS[i];
      const alpha = 0.25 + 0.75 * Math.abs(Math.sin(time * 1.4 + s.phase));
      ctx.fillStyle = `rgba(235, 248, 255, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Glowing Celestial Moon + Halo
    ctx.save();
    ctx.translate(950, 125);
    const halo = ctx.createRadialGradient(0, 0, 30, 0, 0, 150);
    halo.addColorStop(0, 'rgba(255, 232, 179, 0.35)');
    halo.addColorStop(0.5, 'rgba(180, 110, 220, 0.12)');
    halo.addColorStop(1, 'rgba(180, 110, 220, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, 150, 0, Math.PI * 2);
    ctx.fill();

    const moonGrad = ctx.createRadialGradient(-14, -14, 6, 0, 0, 50);
    moonGrad.addColorStop(0, '#fff9e6');
    moonGrad.addColorStop(0.65, '#f2c977');
    moonGrad.addColorStop(1, '#c98e3a');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(56, 246, 255, 0.38)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 88, 18, -0.22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 4. Drifting Twilight Clouds
    for (let i = 0; i < CLOUDS.length; i++) {
      const c = CLOUDS[i];
      const cx = ((c.x + time * c.speed) % (width + c.w * 2)) - c.w;
      ctx.fillStyle = `rgba(255, 175, 200, ${c.alpha})`;
      ctx.beginPath();
      ctx.ellipse(cx, c.y, c.w * 0.5, c.h * 0.5, 0, 0, Math.PI * 2);
      ctx.ellipse(cx - c.w * 0.25, c.y + 5, c.w * 0.32, c.h * 0.4, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + c.w * 0.25, c.y + 4, c.w * 0.35, c.h * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Layered Distant Mountains & Golden Temple Silhouettes
    ctx.fillStyle = 'rgba(22, 12, 46, 0.65)';
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, height - 190);
    ctx.lineTo(240, height - 290);
    ctx.lineTo(480, height - 200);
    ctx.lineTo(760, height - 310);
    ctx.lineTo(1040, height - 210);
    ctx.lineTo(width, height - 260);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(34, 16, 60, 0.78)';
    const pillars = [70, 230, 420, 690, 900, 1090];
    pillars.forEach((px, idx) => {
      const ph = 175 + (idx % 3) * 60;
      ctx.fillRect(px, height - ph, 44, ph);
      ctx.fillRect(px - 8, height - ph, 60, 14);
      ctx.fillRect(px + 6, height - ph - 18, 32, 18);
    });

    // 6. Atmospheric Floating Particles
    for (let i = 0; i < MOTES.length; i++) {
      const m = MOTES[i];
      const my = ((m.y + time * m.vy) % height + height) % height;
      const mx = m.x + Math.sin(time * 1.5 + m.phase) * 12;
      const alpha = 0.25 + 0.4 * Math.sin(time * 2 + m.phase);
      ctx.fillStyle = m.isCyan
        ? `rgba(56, 246, 255, ${Math.max(0.1, alpha).toFixed(2)})`
        : `rgba(244, 201, 93, ${Math.max(0.1, alpha).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(mx, my, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawSolids(ctx, solids) {
    for (let i = 0; i < solids.length; i++) {
      const s = solids[i];
      if (s.x < -10 || s.x >= 1200) continue; // skip invisible boundary walls

      // 2.5D Drop Shadow
      ctx.fillStyle = 'rgba(8, 4, 20, 0.45)';
      ctx.fillRect(s.x + 8, s.y + 10, s.w, s.h);

      // Sandstone body gradient
      const grad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + s.h);
      grad.addColorStop(0, '#9c6e3b');
      grad.addColorStop(0.45, '#6e4925');
      grad.addColorStop(1, '#3b2414');
      ctx.fillStyle = grad;
      ctx.fillRect(s.x, s.y, s.w, s.h);

      // Carved sandstone block seams
      ctx.strokeStyle = 'rgba(35, 18, 8, 0.45)';
      ctx.lineWidth = 1;
      for (let by = s.y + 28; by < s.y + s.h; by += 28) {
        ctx.beginPath();
        ctx.moveTo(s.x, by);
        ctx.lineTo(s.x + s.w, by);
        ctx.stroke();
      }
      for (let bx = s.x + 48; bx < s.x + s.w; bx += 48) {
        ctx.beginPath();
        ctx.moveTo(bx, s.y + 6);
        ctx.lineTo(bx, s.y + s.h);
        ctx.stroke();
      }

      // 2.5D Top Bevel & Golden Trim
      ctx.fillStyle = '#f4c95d';
      ctx.fillRect(s.x, s.y, s.w, 6);
      ctx.fillStyle = 'rgba(255, 245, 200, 0.45)';
      ctx.fillRect(s.x, s.y, s.w, 2);

      ctx.strokeStyle = '#c49235';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(s.x + 0.5, s.y + 0.5, s.w - 1, s.h - 1);
    }
  }

  const SPLASHES = [];
  const RIPPLES = [];

  function spawnSplash(x, y) {
    if (SPLASHES.length > 60) SPLASHES.splice(0, SPLASHES.length - 60);
    if (RIPPLES.length > 20) RIPPLES.splice(0, RIPPLES.length - 20);
    for (let i = 0; i < 8; i++) {
      SPLASHES.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 140,
        vy: -80 - Math.random() * 110,
        life: 0.55 + Math.random() * 0.25
      });
    }
    RIPPLES.push({ x, y, r: 4, life: 0.8 });
  }

  function drawWater(ctx, waterZones, time) {
    for (let i = 0; i < waterZones.length; i++) {
      const w = waterZones[i];
      const flow = (w.flowDir || 0) * 2.5;
      const grad = ctx.createLinearGradient(w.x, w.y, w.x, w.y + w.h);
      grad.addColorStop(0, 'rgba(42, 235, 222, 0.52)');
      grad.addColorStop(0.5, 'rgba(18, 158, 168, 0.68)');
      grad.addColorStop(1, 'rgba(8, 68, 92, 0.86)');
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(w.x, w.y + w.h);
      for (let x = w.x; x <= w.x + w.w; x += 12) {
        const wave = Math.sin(x * 0.045 + time * (3.2 + flow)) * 3.5;
        ctx.lineTo(x, w.y + wave);
      }
      ctx.lineTo(w.x + w.w, w.y + w.h);
      ctx.closePath();
      ctx.fill();

      // Subtle vertical water reflections
      ctx.fillStyle = 'rgba(155, 255, 252, 0.14)';
      for (let rx = w.x + 24; rx < w.x + w.w - 20; rx += 56) {
        const shift = Math.sin(time * 2 + rx) * 4;
        ctx.fillRect(rx + shift, w.y + 8, 6, Math.max(0, w.h - 16));
      }

      // Surface cyan shimmer
      ctx.strokeStyle = 'rgba(155, 255, 252, 0.9)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = w.x; x <= w.x + w.w; x += 12) {
        const wave = Math.sin(x * 0.045 + time * (3.2 + flow)) * 3.5;
        if (x === w.x) ctx.moveTo(x, w.y + wave);
        else ctx.lineTo(x, w.y + wave);
      }
      ctx.stroke();
    }
  }

  function drawWaterEffects(ctx, dt) {
    // Ripples
    for (let i = RIPPLES.length - 1; i >= 0; i--) {
      const r = RIPPLES[i];
      r.r += dt * 48;
      r.life -= dt;
      if (r.life <= 0) {
        RIPPLES.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(155, 255, 252, ${(r.life * 0.9).toFixed(2)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.r, r.r * 0.35, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Splashes
    for (let i = SPLASHES.length - 1; i >= 0; i--) {
      const s = SPLASHES[i];
      s.vy += 420 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) {
        SPLASHES.splice(i, 1);
        continue;
      }
      ctx.fillStyle = `rgba(120, 255, 250, ${Math.min(1, s.life * 1.5).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawWaterfalls(ctx, screws, time) {
    for (let i = 0; i < screws.length; i++) {
      const sc = screws[i];
      if (!sc.active) continue;
      // Animated waterfall stream from top of screw into upper outlet
      const fx = sc.x + sc.w + 4;
      const fy = sc.y + 12;
      const fh = 90;
      ctx.save();
      const grad = ctx.createLinearGradient(fx, fy, fx, fy + fh);
      grad.addColorStop(0, 'rgba(155, 255, 252, 0.85)');
      grad.addColorStop(1, 'rgba(32, 224, 212, 0.25)');
      ctx.fillStyle = grad;
      ctx.fillRect(fx, fy, 10, fh);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      const dropY = fy + ((time * 160) % fh);
      ctx.fillRect(fx + 2, dropY, 6, 10);
      ctx.restore();
    }
  }

  function drawBlocks(ctx, blocks) {
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      // Contact shadow
      ctx.fillStyle = 'rgba(8, 4, 20, 0.4)';
      ctx.fillRect(b.x + 4, b.y + b.h - 2, b.w, 6);

      if (b.material === 'wood') {
        const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
        grad.addColorStop(0, '#c47e42');
        grad.addColorStop(1, '#7a471f');
        ctx.fillStyle = grad;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = '#f4c95d';
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2);

        ctx.save();
        ctx.shadowColor = '#38f6ff';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#38f6ff';
        ctx.beginPath();
        ctx.arc(b.x + b.w / 2, b.y + b.h / 2, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
        grad.addColorStop(0, b.material === 'bronze' ? '#b87635' : '#746e8f');
        grad.addColorStop(1, b.material === 'bronze' ? '#5e3614' : '#3d3852');
        ctx.fillStyle = grad;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = b.material === 'bronze' ? '#f4c95d' : '#a8a0c7';
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2);

        ctx.strokeStyle = '#f4c95d';
        ctx.beginPath();
        ctx.moveTo(b.x + 8, b.y + 8);
        ctx.lineTo(b.x + b.w - 8, b.y + b.h - 8);
        ctx.moveTo(b.x + b.w - 8, b.y + 8);
        ctx.lineTo(b.x + 8, b.y + b.h - 8);
        ctx.stroke();
      }
    }
  }

  function drawPlatesAndGates(ctx, plates, gates) {
    for (let i = 0; i < plates.length; i++) {
      const p = plates[i];
      ctx.fillStyle = p.pressed ? '#38f6ff' : '#d48c3b';
      const offsetY = p.pressed ? 4 : 0;
      ctx.fillRect(p.x, p.y + offsetY, p.w, p.h - offsetY);
      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(p.x, p.y + offsetY, p.w, p.h - offsetY);
    }

    for (let i = 0; i < gates.length; i++) {
      const g = gates[i];
      const grad = ctx.createLinearGradient(g.x, g.y, g.x + g.w, g.y);
      grad.addColorStop(0, '#5e3614');
      grad.addColorStop(0.5, '#c7833c');
      grad.addColorStop(1, '#5e3614');
      ctx.fillStyle = grad;
      ctx.fillRect(g.x, g.y, g.w, g.h);

      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 2;
      ctx.strokeRect(g.x, g.y, g.w, g.h);

      ctx.fillStyle = g.openProgress > 0.5 ? '#38f6ff' : '#f4c95d';
      ctx.beginPath();
      ctx.arc(g.x + g.w / 2, g.y + g.h / 2, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCrystals(ctx, crystals, time) {
    for (let i = 0; i < crystals.length; i++) {
      const c = crystals[i];
      if (c.collected) continue;

      const bob = Math.sin(time * 3 + c.bobPhase) * 4;
      const cx = c.x + c.w / 2;
      const cy = c.y + c.h / 2 + bob;

      ctx.save();
      ctx.shadowColor = '#38f6ff';
      ctx.shadowBlur = 20;
      ctx.fillStyle = '#38f6ff';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 16);
      ctx.lineTo(cx + 12, cy);
      ctx.lineTo(cx, cy + 16);
      ctx.lineTo(cx - 12, cy);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#e8ffff';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 9);
      ctx.lineTo(cx + 5, cy);
      ctx.lineTo(cx, cy + 9);
      ctx.lineTo(cx - 5, cy);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function drawPortal(ctx, portal, unlocked, time) {
    const cx = portal.x + portal.w / 2;
    const cy = portal.y + portal.h / 2;

    ctx.save();
    ctx.strokeStyle = '#f4c95d';
    ctx.lineWidth = 4;
    ctx.strokeRect(portal.x, portal.y, portal.w, portal.h);

    if (unlocked) {
      const pulse = 0.75 + 0.25 * Math.sin(time * 5);
      ctx.shadowColor = '#38f6ff';
      ctx.shadowBlur = 26;
      ctx.fillStyle = `rgba(56, 246, 255, ${(0.48 * pulse).toFixed(2)})`;
      ctx.fillRect(portal.x + 4, portal.y + 4, portal.w - 8, portal.h - 8);

      ctx.strokeStyle = '#e0ffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 14 + Math.sin(time * 4) * 3, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(15, 8, 32, 0.75)';
      ctx.fillRect(portal.x + 4, portal.y + 4, portal.w - 8, portal.h - 8);
    }
    ctx.restore();
  }

  function drawPlayer(ctx, p) {
    ctx.save();
    // Ground contact shadow
    ctx.fillStyle = 'rgba(8, 4, 20, 0.45)';
    ctx.beginPath();
    ctx.ellipse(p.x + p.w / 2, p.y + p.h, p.w * 0.48, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cloak / body
    const bodyGrad = ctx.createLinearGradient(p.x, p.y + 10, p.x, p.y + p.h);
    bodyGrad.addColorStop(0, '#3e2473');
    bodyGrad.addColorStop(1, '#1d0f3b');
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(p.x, p.y + 10, p.w, p.h - 10);
    ctx.strokeStyle = '#f4c95d';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y + 10, p.w, p.h - 10);

    // Head / Hood
    ctx.fillStyle = '#f4c95d';
    ctx.beginPath();
    ctx.arc(p.x + p.w / 2, p.y + 10, 10, 0, Math.PI * 2);
    ctx.fill();

    // Glowing cyan visor
    ctx.shadowColor = '#38f6ff';
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#38f6ff';
    const eyeX = p.facing === 1 ? p.x + p.w / 2 + 3 : p.x + p.w / 2 - 7;
    ctx.fillRect(eyeX, p.y + 7, 5, 4);
    ctx.restore();
  }

  function drawMainMenuScene(ctx, width, height, time) {
    drawBackground(ctx, width, height, time);

    // Ancient Temple Terrace
    const terraceY = height - 130;
    const grad = ctx.createLinearGradient(0, terraceY, 0, height);
    grad.addColorStop(0, '#8a5f32');
    grad.addColorStop(1, '#2b180d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, terraceY, width, 130);
    ctx.fillStyle = '#f4c95d';
    ctx.fillRect(0, terraceY, width, 5);

    // Glowing Celestial Obelisk on the right
    const obX = 940;
    const obBaseY = terraceY;
    ctx.save();
    ctx.fillStyle = '#3b2414';
    ctx.beginPath();
    ctx.moveTo(obX - 36, obBaseY);
    ctx.lineTo(obX - 20, obBaseY - 290);
    ctx.lineTo(obX, obBaseY - 335);
    ctx.lineTo(obX + 20, obBaseY - 290);
    ctx.lineTo(obX + 36, obBaseY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#f4c95d';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Glowing cyan runes & apex
    const pulse = 0.65 + 0.35 * Math.sin(time * 3);
    ctx.shadowColor = '#38f6ff';
    ctx.shadowBlur = 22;
    ctx.fillStyle = `rgba(56, 246, 255, ${pulse.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(obX, obBaseY - 295, 10, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 4; i++) {
      ctx.fillRect(obX - 5, obBaseY - 230 + i * 48, 10, 22);
    }
    ctx.restore();
  }

  function drawHighlight(ctx, obj, label, time) {
    if (!obj) return;
    ctx.save();
    const pulse = 0.6 + 0.4 * Math.sin(time * 6);
    ctx.strokeStyle = `rgba(56, 246, 255, ${pulse.toFixed(2)})`;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 4]);
    ctx.strokeRect(obj.x - 4, obj.y - 4, obj.w + 8, obj.h + 8);
    ctx.setLineDash([]);

    if (label) {
      ctx.font = '600 12px Segoe UI, sans-serif';
      const tw = ctx.measureText(label).width + 14;
      const lx = Math.max(8, Math.min(1200 - tw - 8, obj.x + obj.w / 2 - tw / 2));
      const ly = Math.max(24, obj.y - 12);
      ctx.fillStyle = 'rgba(11, 16, 44, 0.9)';
      ctx.fillRect(lx, ly - 16, tw, 20);
      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 1;
      ctx.strokeRect(lx, ly - 16, tw, 20);
      ctx.fillStyle = '#38f6ff';
      ctx.fillText(label, lx + 7, ly - 2);
    }
    ctx.restore();
  }

  function drawActionFeedback(ctx, message, alpha) {
    if (!message || alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.font = '600 14px Segoe UI, sans-serif';
    const tw = ctx.measureText(message).width + 24;
    const x = 600 - tw / 2;
    const y = 70;
    ctx.fillStyle = 'rgba(11, 16, 44, 0.88)';
    ctx.fillRect(x, y, tw, 28);
    ctx.strokeStyle = '#38f6ff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, tw, 28);
    ctx.fillStyle = '#f4c95d';
    ctx.fillText(message, x + 12, y + 19);
    ctx.restore();
  }

  function drawArchimedesScrews(ctx, screws) {
    for (let i = 0; i < screws.length; i++) {
      const s = screws[i];
      ctx.save();

      // Bronze outer housing
      const grad = ctx.createLinearGradient(s.x, s.y, s.x + s.w, s.y);
      grad.addColorStop(0, '#5e3614');
      grad.addColorStop(0.5, '#b87635');
      grad.addColorStop(1, '#5e3614');
      ctx.fillStyle = grad;
      ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 2;
      ctx.strokeRect(s.x, s.y, s.w, s.h);

      // Rotating spiral blades inside housing
      ctx.beginPath();
      ctx.rect(s.x + 4, s.y + 4, s.w - 8, s.h - 8);
      ctx.clip();

      ctx.strokeStyle = s.active ? '#38f6ff' : '#e6b84c';
      ctx.lineWidth = 4;
      const step = 18;
      const offset = (s.angle * 10) % step;
      for (let y = s.y - step + offset; y < s.y + s.h + step; y += step) {
        ctx.beginPath();
        ctx.moveTo(s.x + 4, y);
        ctx.lineTo(s.x + s.w - 4, y + 12);
        ctx.stroke();
      }
      ctx.restore();

      // Rotating bronze gear at base
      const gx = s.x + s.w / 2;
      const gy = s.y + s.h - 14;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(s.angle);
      ctx.fillStyle = '#a86b32';
      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (let t = 0; t < 6; t++) {
        ctx.rotate(Math.PI / 3);
        ctx.fillRect(-3, -18, 6, 5);
      }
      ctx.fillStyle = s.active ? '#38f6ff' : '#2b144d';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawSandBlockages(ctx, sandBlockages, time) {
    for (let i = 0; i < sandBlockages.length; i++) {
      const sb = sandBlockages[i];
      if (sb.clearProgress >= 1) continue;

      const alpha = 1 - sb.clearProgress;
      const curH = sb.h * alpha;
      const curY = sb.y + (sb.h - curH);

      ctx.save();
      ctx.globalAlpha = alpha;
      const grad = ctx.createLinearGradient(sb.x, curY, sb.x, curY + curH);
      grad.addColorStop(0, '#e8b968');
      grad.addColorStop(0.5, '#c78c38');
      grad.addColorStop(1, '#85531a');
      ctx.fillStyle = grad;

      // Mound silhouette
      ctx.beginPath();
      ctx.moveTo(sb.x, curY + curH);
      ctx.lineTo(sb.x + 6, curY + 8);
      ctx.quadraticCurveTo(sb.x + sb.w / 2, curY - 8, sb.x + sb.w - 6, curY + 8);
      ctx.lineTo(sb.x + sb.w, curY + curH);
      ctx.closePath();
      ctx.fill();

      // Drifting desert sand particles
      ctx.fillStyle = '#ffe19c';
      for (let p = 0; p < 8; p++) {
        const px = sb.x + ((time * 28 + p * 17) % (sb.w + 16)) - 8;
        const py = curY + 10 + (p * 9) % Math.max(12, curH - 12);
        ctx.fillRect(px, py, 3, 2);
      }
      ctx.restore();
    }
  }

  function drawPipes(ctx, pipes, time) {
    for (let i = 0; i < pipes.length; i++) {
      const p = pipes[i];
      ctx.save();

      // Bronze pipe casing
      ctx.strokeStyle = '#6e4119';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x1, p.y1);
      ctx.lineTo(p.x2, p.y2);
      ctx.stroke();

      // Golden pipe highlight
      ctx.strokeStyle = '#c7833c';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(p.x1, p.y1);
      ctx.lineTo(p.x2, p.y2);
      ctx.stroke();

      // Animated flowing water pulses when connected & flowing
      if (p.flowing) {
        ctx.strokeStyle = '#38f6ff';
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 14]);
        ctx.lineDashOffset = -time * 60;
        ctx.beginPath();
        ctx.moveTo(p.x1, p.y1);
        ctx.lineTo(p.x2, p.y2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Junction node at midpoint
      const jx = p.x + p.w / 2;
      const jy = p.y + p.h / 2;
      ctx.fillStyle = p.connected ? (p.flowing ? '#38f6ff' : '#f4c95d') : '#ff5e5e';
      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(jx, jy, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }
  }

  function drawDiverters(ctx, diverters) {
    for (let i = 0; i < diverters.length; i++) {
      const d = diverters[i];
      const cx = d.x + d.w / 2;
      const cy = d.y + d.h / 2;

      ctx.save();
      // Bronze housing
      ctx.fillStyle = '#6e4119';
      ctx.fillRect(d.x, d.y + 12, d.w, d.h - 12);
      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 2;
      ctx.strokeRect(d.x, d.y + 12, d.w, d.h - 12);

      // Rotating sluice lever
      ctx.translate(cx, cy + 4);
      ctx.rotate(d.leverAngle);
      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -24);
      ctx.stroke();

      ctx.fillStyle = '#38f6ff';
      ctx.beginPath();
      ctx.arc(0, -24, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Route badge
      ctx.save();
      ctx.font = '700 11px Segoe UI, sans-serif';
      ctx.fillStyle = '#38f6ff';
      ctx.fillText(d.route, cx - 4, d.y + d.h - 6);
      ctx.restore();
    }
  }

  function drawSentries(ctx, sentries, time) {
    for (let i = 0; i < sentries.length; i++) {
      const s = sentries[i];
      ctx.save();
      // Bronze sentinel body
      ctx.fillStyle = '#7a4419';
      ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 2;
      ctx.strokeRect(s.x, s.y, s.w, s.h);

      // Detection cone / warning indicator
      const coneLen = 75;
      const eyeY = s.y + 13;
      const eyeStart = s.dir === 1 ? s.x + s.w : s.x;
      const coneGrad = ctx.createLinearGradient(eyeStart, eyeY, eyeStart + s.dir * coneLen, eyeY);
      coneGrad.addColorStop(0, 'rgba(255, 80, 80, 0.35)');
      coneGrad.addColorStop(1, 'rgba(255, 80, 80, 0)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(eyeStart, eyeY);
      ctx.lineTo(eyeStart + s.dir * coneLen, eyeY - 18);
      ctx.lineTo(eyeStart + s.dir * coneLen, eyeY + 18);
      ctx.closePath();
      ctx.fill();

      // Glowing warning eye
      const pulse = 0.65 + 0.35 * Math.sin(time * 8);
      ctx.shadowColor = '#ff4d4d';
      ctx.shadowBlur = 12;
      ctx.fillStyle = `rgba(255, 80, 80, ${pulse.toFixed(2)})`;
      const eyeX = s.dir === 1 ? s.x + s.w - 11 : s.x + 5;
      ctx.fillRect(eyeX, s.y + 10, 6, 6);
      ctx.restore();
    }
  }

  function drawMovingBridges(ctx, bridges) {
    for (let i = 0; i < bridges.length; i++) {
      const b = bridges[i];
      ctx.save();
      ctx.fillStyle = '#8a5f32';
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.fillStyle = '#f4c95d';
      ctx.fillRect(b.x, b.y, b.w, 4);
      ctx.strokeStyle = '#38f6ff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(b.x, b.y, b.w, b.h);
      ctx.restore();
    }
  }

  function drawWindZones(ctx, windZones, time) {
    for (let i = 0; i < windZones.length; i++) {
      const wz = windZones[i];
      ctx.save();
      ctx.fillStyle = 'rgba(244, 201, 93, 0.08)';
      ctx.fillRect(wz.x, wz.y, wz.w, wz.h);

      // Animated wind streaks & drifting desert dust
      const dir = (wz.forceX || 1) >= 0 ? 1 : -1;
      ctx.strokeStyle = 'rgba(255, 225, 156, 0.42)';
      ctx.lineWidth = 1.5;
      for (let s = 0; s < 8; s++) {
        const sy = wz.y + ((s * 37 + 15) % wz.h);
        const sx = wz.x + (((time * 140 * dir + s * 63) % wz.w) + wz.w) % wz.w;
        const len = 28;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(Math.min(wz.x + wz.w, sx + len), sy);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawObeliskAwakening(ctx, width, height, progress, time) {
    drawMainMenuScene(ctx, width, height, time);

    const obX = 940;
    const obBaseY = height - 130;
    const glow = Math.min(1, progress * 1.4);

    ctx.save();
    // Golden & Cyan energy beam shooting into the twilight sky
    const beamGrad = ctx.createLinearGradient(obX, obBaseY - 335, obX, 0);
    beamGrad.addColorStop(0, `rgba(56, 246, 255, ${(0.85 * glow).toFixed(2)})`);
    beamGrad.addColorStop(0.5, `rgba(244, 201, 93, ${(0.45 * glow).toFixed(2)})`);
    beamGrad.addColorStop(1, 'rgba(56, 246, 255, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(obX - 24 * glow, 0, 48 * glow, obBaseY - 320);

    // Expanding celestial shockwave ring
    const ringR = (progress * 320) % 320;
    ctx.strokeStyle = `rgba(56, 246, 255, ${(1 - ringR / 320).toFixed(2)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(obX, obBaseY - 295, ringR, 0, Math.PI * 2);
    ctx.stroke();

    // Banner text: THE ETERNAL OBELISK AWAKENED !
    ctx.textAlign = 'center';
    ctx.shadowColor = '#38f6ff';
    ctx.shadowBlur = 20;
    ctx.font = '700 36px Segoe UI, sans-serif';
    ctx.fillStyle = '#f4c95d';
    ctx.fillText('THE ETERNAL OBELISK AWAKENED !', width / 2, height * 0.34);
    ctx.restore();
  }

  function drawRelic(ctx, relic, time) {
    if (!relic || relic.collected) return;
    const bob = Math.sin(time * 3.5) * 4;
    const cx = relic.x + 14;
    const cy = relic.y + 14 + bob;
    ctx.save();
    ctx.shadowColor = '#f4c95d';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#f4c95d';
    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38f6ff';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return {
    drawBackground,
    drawMainMenuScene,
    drawObeliskAwakening,
    drawRelic,
    drawHighlight,
    drawActionFeedback,
    drawArchimedesScrews,
    drawSandBlockages,
    drawPipes,
    drawDiverters,
    drawSentries,
    drawMovingBridges,
    drawWindZones,
    spawnSplash,
    drawWaterEffects,
    drawWaterfalls,
    drawSolids,
    drawWater,
    drawBlocks,
    drawPlatesAndGates,
    drawCrystals,
    drawPortal,
    drawPlayer
  };
})();
