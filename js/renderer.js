window.GA = window.GA || {};

window.GA.Renderer = (function () {
  const STARS = Array.from({ length: 75 }, () => ({
    x: Math.random() * 1200,
    y: Math.random() * 480,
    r: 0.7 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2
  }));

  function drawBackground(ctx, width, height, time) {
    // Purple twilight sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, '#110824');
    skyGrad.addColorStop(0.55, '#2b1452');
    skyGrad.addColorStop(1, '#4b1f6f');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Twinkling stars
    for (let i = 0; i < STARS.length; i++) {
      const s = STARS[i];
      const alpha = 0.35 + 0.65 * Math.abs(Math.sin(time * 1.5 + s.phase));
      ctx.fillStyle = `rgba(220, 245, 255, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Celestial ringed moon
    ctx.save();
    ctx.translate(960, 130);
    const moonGrad = ctx.createRadialGradient(-12, -12, 8, 0, 0, 54);
    moonGrad.addColorStop(0, '#fff4cc');
    moonGrad.addColorStop(0.7, '#e6b84c');
    moonGrad.addColorStop(1, 'rgba(230, 184, 76, 0.05)');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 52, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(56, 246, 255, 0.32)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 92, 20, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Distant golden temple silhouettes
    ctx.fillStyle = 'rgba(30, 14, 58, 0.72)';
    const pillars = [80, 220, 410, 680, 890, 1080];
    pillars.forEach((px, idx) => {
      const ph = 180 + (idx % 3) * 65;
      ctx.fillRect(px, height - ph, 46, ph);
      ctx.fillRect(px - 8, height - ph, 62, 14);
    });
  }

  function drawSolids(ctx, solids) {
    for (let i = 0; i < solids.length; i++) {
      const s = solids[i];
      // Golden temple stone
      const grad = ctx.createLinearGradient(s.x, s.y, s.x, s.y + s.h);
      grad.addColorStop(0, '#78552b');
      grad.addColorStop(1, '#3f2818');
      ctx.fillStyle = grad;
      ctx.fillRect(s.x, s.y, s.w, s.h);

      // Ornate gold top trim
      ctx.fillStyle = '#f4c95d';
      ctx.fillRect(s.x, s.y, s.w, 4);

      // Subtle border
      ctx.strokeStyle = '#b5892e';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(s.x + 0.5, s.y + 0.5, s.w - 1, s.h - 1);
    }
  }

  function drawWater(ctx, waterZones, time) {
    for (let i = 0; i < waterZones.length; i++) {
      const w = waterZones[i];
      const grad = ctx.createLinearGradient(w.x, w.y, w.x, w.y + w.h);
      grad.addColorStop(0, 'rgba(32, 224, 212, 0.58)');
      grad.addColorStop(1, 'rgba(12, 104, 122, 0.82)');
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(w.x, w.y + w.h);
      for (let x = w.x; x <= w.x + w.w; x += 12) {
        const wave = Math.sin(x * 0.045 + time * 3.2) * 3.5;
        ctx.lineTo(x, w.y + wave);
      }
      ctx.lineTo(w.x + w.w, w.y + w.h);
      ctx.closePath();
      ctx.fill();

      // Surface cyan shimmer
      ctx.strokeStyle = 'rgba(120, 255, 250, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = w.x; x <= w.x + w.w; x += 12) {
        const wave = Math.sin(x * 0.045 + time * 3.2) * 3.5;
        if (x === w.x) ctx.moveTo(x, w.y + wave);
        else ctx.lineTo(x, w.y + wave);
      }
      ctx.stroke();
    }
  }

  function drawBlocks(ctx, blocks) {
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (b.material === 'wood') {
        // Aether-Wood (floats)
        ctx.fillStyle = '#9c6234';
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = '#e6b84c';
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2);
        // Buoyancy glyph
        ctx.fillStyle = '#38f6ff';
        ctx.beginPath();
        ctx.arc(b.x + b.w / 2, b.y + b.h / 2, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Heavy Stone / Bronze (sinks)
        ctx.fillStyle = b.material === 'bronze' ? '#8c5828' : '#58536e';
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = b.material === 'bronze' ? '#f4c95d' : '#9c94ba';
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2);
        // Heavy glyph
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
      grad.addColorStop(0, '#6e4119');
      grad.addColorStop(0.5, '#b87635');
      grad.addColorStop(1, '#6e4119');
      ctx.fillStyle = grad;
      ctx.fillRect(g.x, g.y, g.w, g.h);

      ctx.strokeStyle = '#f4c95d';
      ctx.lineWidth = 2;
      ctx.strokeRect(g.x, g.y, g.w, g.h);

      // Bronze gear detail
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
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#38f6ff';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 15);
      ctx.lineTo(cx + 11, cy);
      ctx.lineTo(cx, cy + 15);
      ctx.lineTo(cx - 11, cy);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#e0ffff';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 8);
      ctx.lineTo(cx + 5, cy);
      ctx.lineTo(cx, cy + 8);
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
    // Stone arch
    ctx.strokeStyle = '#f4c95d';
    ctx.lineWidth = 4;
    ctx.strokeRect(portal.x, portal.y, portal.w, portal.h);

    if (unlocked) {
      const pulse = 0.75 + 0.25 * Math.sin(time * 5);
      ctx.shadowColor = '#38f6ff';
      ctx.shadowBlur = 24;
      ctx.fillStyle = `rgba(56, 246, 255, ${(0.45 * pulse).toFixed(2)})`;
      ctx.fillRect(portal.x + 4, portal.y + 4, portal.w - 8, portal.h - 8);

      ctx.strokeStyle = '#e0ffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 14 + Math.sin(time * 4) * 3, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(20, 11, 41, 0.7)';
      ctx.fillRect(portal.x + 4, portal.y + 4, portal.w - 8, portal.h - 8);
    }
    ctx.restore();
  }

  function drawPlayer(ctx, p) {
    ctx.save();
    // Cloak / body
    ctx.fillStyle = '#2d1b54';
    ctx.fillRect(p.x, p.y + 10, p.w, p.h - 10);
    ctx.strokeStyle = '#f4c95d';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.x, p.y + 10, p.w, p.h - 10);

    // Head / Hood
    ctx.fillStyle = '#f4c95d';
    ctx.beginPath();
    ctx.arc(p.x + p.w / 2, p.y + 10, 10, 0, Math.PI * 2);
    ctx.fill();

    // Glowing cyan visor/core
    ctx.shadowColor = '#38f6ff';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#38f6ff';
    const eyeX = p.facing === 1 ? p.x + p.w / 2 + 3 : p.x + p.w / 2 - 7;
    ctx.fillRect(eyeX, p.y + 7, 5, 4);
    ctx.restore();
  }

  return {
    drawBackground,
    drawSolids,
    drawWater,
    drawBlocks,
    drawPlatesAndGates,
    drawCrystals,
    drawPortal,
    drawPlayer
  };
})();
