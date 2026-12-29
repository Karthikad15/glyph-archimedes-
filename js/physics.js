window.GA = window.GA || {};

window.GA.Physics = (function () {
  const GRAVITY = 1350; // px/s^2
  const WATER_DRAG_X = 0.88;
  const WATER_DRAG_Y = 0.86;
  const AIR_DRAG_X = 0.995;

  function aabbOverlap(a, b) {
    return (
      a.x < b.x + b.w &&
      a.x + a.w > b.x &&
      a.y < b.y + b.h &&
      a.y + a.h > b.y
    );
  }

  /**
   * Computes submerged fraction [0..1] of rect `body` inside `waterRect`.
   */
  function getSubmergedFraction(body, waterRect) {
    const overlapX = Math.max(0, Math.min(body.x + body.w, waterRect.x + waterRect.w) - Math.max(body.x, waterRect.x));
    const overlapY = Math.max(0, Math.min(body.y + body.h, waterRect.y + waterRect.h) - Math.max(body.y, waterRect.y));
    if (overlapX <= 0 || overlapY <= 0) return 0;
    const bodyArea = body.w * body.h;
    return Math.min(1, (overlapX * overlapY) / bodyArea);
  }

  /**
   * Applies gravity, Archimedes buoyancy from water zones, and drag.
   * `body.density`: < 1.0 floats (e.g. wood = 0.45), > 1.0 sinks (e.g. stone = 2.4), player = 0.92.
   */
  function applyForces(body, waterZones, dt) {
    body.vy += GRAVITY * dt;

    let maxSubmerged = 0;
    let activeFlowDir = 0;
    for (let i = 0; i < waterZones.length; i++) {
      const wz = waterZones[i];
      const frac = getSubmergedFraction(body, wz);
      if (frac > maxSubmerged) {
        maxSubmerged = frac;
        activeFlowDir = wz.flowDir || 0;
      }
    }

    body.inWater = maxSubmerged > 0.05;
    body.submerged = maxSubmerged;

    if (maxSubmerged > 0) {
      const density = body.density !== undefined ? body.density : 1.0;
      // Archimedes principle: buoyant force = (water_density / body_density) * gravity * submerged_fraction
      const buoyancyAccel = (1.0 / density) * GRAVITY * maxSubmerged;
      body.vy -= buoyancyAccel * dt;

      // Apply aqueduct/spring current flow
      if (activeFlowDir !== 0) {
        body.vx += activeFlowDir * 110 * maxSubmerged * dt;
      }

      body.vx *= Math.pow(WATER_DRAG_X, dt * 60);
      body.vy *= Math.pow(WATER_DRAG_Y, dt * 60);
    } else {
      body.vx *= Math.pow(AIR_DRAG_X, dt * 60);
    }
  }

  /**
   * Resolves AABB collision between dynamic `body` and static `solid`.
   * Returns collision side: 'top', 'bottom', 'left', 'right', or null.
   */
  function resolveStaticAABB(body, solid) {
    if (!aabbOverlap(body, solid)) return null;

    const overlapLeft = (body.x + body.w) - solid.x;
    const overlapRight = (solid.x + solid.w) - body.x;
    const overlapTop = (body.y + body.h) - solid.y;
    const overlapBottom = (solid.y + solid.h) - body.y;

    const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

    if (minOverlap === overlapTop) {
      body.y = solid.y - body.h;
      if (body.vy > 0) body.vy = 0;
      body.onGround = true;
      return 'top';
    } else if (minOverlap === overlapBottom) {
      body.y = solid.y + solid.h;
      if (body.vy < 0) body.vy = 0;
      return 'bottom';
    } else if (minOverlap === overlapLeft) {
      body.x = solid.x - body.w;
      if (body.vx > 0) body.vx = 0;
      return 'left';
    } else {
      body.x = solid.x + solid.w;
      if (body.vx < 0) body.vx = 0;
      return 'right';
    }
  }

  function applyWind(body, windZones, dt) {
    if (!windZones || windZones.length === 0) return;
    for (let i = 0; i < windZones.length; i++) {
      const wz = windZones[i];
      if (aabbOverlap(body, wz)) {
        body.vx += (wz.forceX || 0) * dt;
        body.vy += (wz.forceY || 0) * dt;
      }
    }
  }

  return {
    GRAVITY,
    aabbOverlap,
    getSubmergedFraction,
    applyForces,
    applyWind,
    resolveStaticAABB
  };
})();
