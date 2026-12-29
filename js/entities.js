window.GA = window.GA || {};

window.GA.Entities = (function () {
  class Player {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.w = 30;
      this.h = 44;
      this.vx = 0;
      this.vy = 0;
      this.density = 0.92; // slightly buoyant in water
      this.onGround = false;
      this.inWater = false;
      this.wasInWater = false;
      this.facing = 1;
      this.speed = 290;
      this.jumpForce = 560;
      this.animTime = 0;
    }

    update(input, waterZones, solids, blocks, dt) {
      const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      if (moveDir !== 0) {
        this.facing = moveDir;
        this.vx = moveDir * this.speed;
        this.animTime += dt * 10;
      } else {
        this.vx *= Math.pow(0.75, dt * 60);
        if (Math.abs(this.vx) < 4) this.vx = 0;
      }

      if (input.jump) {
        if (this.onGround) {
          this.vy = -this.jumpForce;
          this.onGround = false;
          window.GA.Audio.playJump();
        } else if (this.inWater) {
          // Swim upward gently
          this.vy = Math.max(this.vy - 950 * dt, -260);
        }
      }

      window.GA.Physics.applyForces(this, waterZones, dt);

      if (this.inWater && !this.wasInWater) {
        window.GA.Audio.playSplash();
        if (window.GA.Renderer && window.GA.Renderer.spawnSplash) {
          window.GA.Renderer.spawnSplash(this.x + this.w / 2, this.y + this.h / 2);
        }
      }
      this.wasInWater = this.inWater;

      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.onGround = false;

      // Resolve against static solids & closed gates
      for (let i = 0; i < solids.length; i++) {
        window.GA.Physics.resolveStaticAABB(this, solids[i]);
      }

      // Interact / push blocks
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        if (!window.GA.Physics.aabbOverlap(this, b)) continue;

        const overlapTop = (this.y + this.h) - b.y;
        const overlapBottom = (b.y + b.h) - this.y;
        const overlapLeft = (this.x + this.w) - b.x;
        const overlapRight = (b.x + b.w) - this.x;
        const minOverlap = Math.min(overlapTop, overlapBottom, overlapLeft, overlapRight);

        if (minOverlap === overlapTop && this.vy >= 0) {
          this.y = b.y - this.h;
          this.vy = b.vy;
          this.onGround = true;
        } else if (minOverlap === overlapBottom && this.vy < 0) {
          this.y = b.y + b.h;
          this.vy = 0;
        } else if (minOverlap === overlapLeft) {
          b.vx += (b.pushSpeed || 140) * dt * 12;
          this.x = b.x - this.w;
        } else if (minOverlap === overlapRight) {
          b.vx -= (b.pushSpeed || 140) * dt * 12;
          this.x = b.x + b.w;
        }
      }
    }
  }

  class Block {
    constructor(x, y, w, h, material = 'wood') {
      this.x = x;
      this.y = y;
      this.w = w;
      this.h = h;
      this.vx = 0;
      this.vy = 0;
      this.material = material; // 'wood' (floats), 'stone' (sinks), 'bronze' (sinks, heavy)
      this.density = material === 'wood' ? 0.45 : material === 'bronze' ? 3.0 : 2.2;
      this.pushSpeed = material === 'wood' ? 180 : 125;
      this.onGround = false;
      this.inWater = false;
      this.wasInWater = false;
    }

    update(waterZones, solids, dt) {
      window.GA.Physics.applyForces(this, waterZones, dt);

      if (this.inWater && !this.wasInWater) {
        window.GA.Audio.playSplash();
        if (window.GA.Renderer && window.GA.Renderer.spawnSplash) {
          window.GA.Renderer.spawnSplash(this.x + this.w / 2, this.y + this.h / 2);
        }
      }
      this.wasInWater = this.inWater;

      this.vx *= Math.pow(0.8, dt * 60);
      if (Math.abs(this.vx) < 2) this.vx = 0;

      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.onGround = false;

      for (let i = 0; i < solids.length; i++) {
        window.GA.Physics.resolveStaticAABB(this, solids[i]);
      }
    }
  }

  class PressurePlate {
    constructor(x, y, w, targetId) {
      this.x = x;
      this.y = y;
      this.w = w;
      this.h = 10;
      this.targetId = targetId;
      this.pressed = false;
      this.wasPressed = false;
    }

    update(player, blocks) {
      let active = false;
      const triggerBox = { x: this.x, y: this.y - 6, w: this.w, h: this.h + 6 };

      if (window.GA.Physics.aabbOverlap(player, triggerBox)) {
        active = true;
      }
      for (let i = 0; i < blocks.length; i++) {
        if (window.GA.Physics.aabbOverlap(blocks[i], triggerBox)) {
          active = true;
          break;
        }
      }

      this.pressed = active;
      if (this.pressed && !this.wasPressed) {
        window.GA.Audio.playPlate();
      }
      this.wasPressed = this.pressed;
    }
  }

  class BronzeGate {
    constructor(id, x, y, w, h, openOffsetY = -120) {
      this.id = id;
      this.baseX = x;
      this.baseY = y;
      this.x = x;
      this.y = y;
      this.w = w;
      this.h = h;
      this.openOffsetY = openOffsetY;
      this.openProgress = 0; // 0 = closed, 1 = open
      this.wasOpen = false;
    }

    update(isOpen, dt) {
      const target = isOpen ? 1 : 0;
      if (isOpen && !this.wasOpen) {
        window.GA.Audio.playGate();
      }
      this.wasOpen = isOpen;

      this.openProgress += (target - this.openProgress) * Math.min(1, dt * 6);
      this.y = this.baseY + this.openOffsetY * this.openProgress;
    }
  }

  class Crystal {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.w = 24;
      this.h = 30;
      this.collected = false;
      this.bobPhase = Math.random() * Math.PI * 2;
    }
  }

  class ArchimedesScrew {
    constructor(config) {
      this.id = config.id;
      this.x = config.x;
      this.y = config.y;
      this.w = config.w || 44;
      this.h = config.h || 150;
      this.active = Boolean(config.active);
      this.angle = 0;
      this.sourceIdx = config.sourceIdx;
      this.targetIdx = config.targetIdx;
      this.transferRate = config.transferRate || 28; // px/sec
      this.minSourceH = config.minSourceH || 24;
      this.maxTargetH = config.maxTargetH || 160;
    }

    update(waterZones, dt) {
      if (!this.active) return;
      this.angle += dt * 7;

      const src = waterZones[this.sourceIdx];
      const dst = waterZones[this.targetIdx];
      if (!src || !dst) return;

      if (src.h > this.minSourceH && dst.h < this.maxTargetH) {
        const delta = Math.min(this.transferRate * dt, src.h - this.minSourceH, this.maxTargetH - dst.h);
        src.y += delta;
        src.h -= delta;
        dst.y -= delta;
        dst.h += delta;
      }
    }
  }

  class SandBlockage {
    constructor(config) {
      this.id = config.id;
      this.x = config.x;
      this.y = config.y;
      this.w = config.w || 48;
      this.h = config.h || 70;
      this.cleared = false;
      this.clearProgress = 0; // 0 = solid, 1 = dissolved
    }

    update(dt) {
      if (this.cleared && this.clearProgress < 1) {
        this.clearProgress = Math.min(1, this.clearProgress + dt * 2.5);
      }
    }
  }

  class WaterPipe {
    constructor(config) {
      this.id = config.id;
      this.x1 = config.x1;
      this.y1 = config.y1;
      this.x2 = config.x2;
      this.y2 = config.y2;
      this.connected = config.connected !== undefined ? config.connected : true;
      this.flowing = false;
      // Junction hitbox at midpoint
      this.x = (this.x1 + this.x2) / 2 - 18;
      this.y = (this.y1 + this.y2) / 2 - 18;
      this.w = 36;
      this.h = 36;
    }

    update(isSourceActive, isBlocked) {
      this.flowing = this.connected && isSourceActive && !isBlocked;
    }
  }

  class HydraulicDiverter {
    constructor(config) {
      this.id = config.id;
      this.x = config.x;
      this.y = config.y;
      this.w = config.w || 42;
      this.h = config.h || 42;
      this.route = config.route || 'A'; // 'A' or 'B'
      this.leverAngle = this.route === 'A' ? -0.45 : 0.45;
      this.screwId = config.screwId || null;
      this.targetA = config.targetA;
      this.targetB = config.targetB;
    }

    update(dt) {
      const targetAngle = this.route === 'A' ? -0.45 : 0.45;
      this.leverAngle += (targetAngle - this.leverAngle) * Math.min(1, dt * 8);
    }
  }

  class GuardianSentry {
    constructor(config) {
      this.x = config.x;
      this.y = config.y;
      this.w = config.w || 32;
      this.h = config.h || 40;
      this.xMin = config.xMin;
      this.xMax = config.xMax;
      this.speed = config.speed || 95;
      this.dir = 1;
    }

    update(dt, blocks = []) {
      this.x += this.dir * this.speed * dt;
      if (this.x <= this.xMin) {
        this.x = this.xMin;
        this.dir = 1;
      } else if (this.x + this.w >= this.xMax) {
        this.x = this.xMax - this.w;
        this.dir = -1;
      }

      // Predictably turn around if a pushable block is in the patrol path
      for (let i = 0; i < blocks.length; i++) {
        if (window.GA.Physics.aabbOverlap(this, blocks[i])) {
          this.dir *= -1;
          this.x += this.dir * 6;
          break;
        }
      }
    }
  }

  class MovingBridge {
    constructor(config) {
      this.x = config.x;
      this.y = config.y;
      this.w = config.w || 120;
      this.h = config.h || 22;
      this.x1 = config.x;
      this.x2 = config.x2 !== undefined ? config.x2 : config.x + 140;
      this.speed = config.speed || 75;
      this.dir = 1;
      this.dx = 0;
    }

    update(dt) {
      const prevX = this.x;
      this.x += this.dir * this.speed * dt;
      if (this.x <= this.x1) {
        this.x = this.x1;
        this.dir = 1;
      } else if (this.x >= this.x2) {
        this.x = this.x2;
        this.dir = -1;
      }
      this.dx = this.x - prevX;
    }
  }

  return {
    Player,
    Block,
    PressurePlate,
    BronzeGate,
    Crystal,
    ArchimedesScrew,
    SandBlockage,
    WaterPipe,
    HydraulicDiverter,
    GuardianSentry,
    MovingBridge
  };
})();
