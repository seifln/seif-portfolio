import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { ThemeService } from '../services/theme.service';

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

@Component({
  selector: 'app-interactive-backdrop',
  standalone: true,
  template: `
    <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
      <!-- Ambient Fixed Depth Mesh (eliminates flat black voids) -->
      <div class="backdrop-ambient-mesh absolute inset-0"></div>

      <!-- Subtle Matte Micro-Grain Texture -->
      <div class="backdrop-noise absolute inset-0"></div>

      <!-- 60fps Cursor-Illuminated Grid, Aurora Trail & Node Crosshairs -->
      <canvas #gridCanvas class="absolute inset-0 w-full h-full"></canvas>
    </div>
  `,
})
export class InteractiveBackdropComponent implements AfterViewInit, OnDestroy {
  @ViewChild('gridCanvas', { static: true })
  private readonly canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly themeService = inject(ThemeService);

  private ctx: CanvasRenderingContext2D | null = null;
  private rafId = 0;
  private width = 0;
  private height = 0;
  private dpr = 1;

  // Target mouse & spring-interpolated smooth cursor position
  private targetX = -999;
  private targetY = -999;
  private cursorX = -999;
  private cursorY = -999;
  private trailX = -999;
  private trailY = -999;
  private isPointerActive = false;
  private activeStrength = 0;

  private ripples: ClickRipple[] = [];
  private reducedMotion = false;

  private readonly GRID_SIZE = 48;
  private readonly LIGHT_RADIUS = 270;

  private readonly handleMouseMove = (e: MouseEvent): void => {
    this.targetX = e.clientX;
    this.targetY = e.clientY;
    if (!this.isPointerActive) {
      this.cursorX = e.clientX;
      this.cursorY = e.clientY;
      this.trailX = e.clientX;
      this.trailY = e.clientY;
      this.isPointerActive = true;
    }
  };

  private readonly handleMouseLeave = (): void => {
    this.isPointerActive = false;
  };

  private readonly handleClick = (e: MouseEvent): void => {
    if (this.reducedMotion) {
      return;
    }
    this.ripples.push({
      x: e.clientX,
      y: e.clientY,
      radius: 8,
      alpha: 0.45,
    });
    if (this.ripples.length > 5) {
      this.ripples.shift();
    }
  };

  private readonly handleResize = (): void => {
    this.resizeCanvas();
  };

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d', { alpha: true });
    if (!this.ctx) {
      return;
    }

    this.resizeCanvas();
    window.addEventListener('resize', this.handleResize, { passive: true });
    window.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', this.handleMouseLeave, { passive: true });
    window.addEventListener('click', this.handleClick, { passive: true });

    this.renderFrame();
  }

  ngOnDestroy(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.handleResize);
      window.removeEventListener('mousemove', this.handleMouseMove);
      document.removeEventListener('mouseleave', this.handleMouseLeave);
      window.removeEventListener('click', this.handleClick);
    }
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = Math.floor(this.width * this.dpr);
    canvas.height = Math.floor(this.height * this.dpr);
    if (this.ctx) {
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }
  }

  private renderFrame = (): void => {
    this.rafId = requestAnimationFrame(this.renderFrame);
    const ctx = this.ctx;
    if (!ctx) {
      return;
    }

    if (document.hidden) {
      return;
    }

    const isDark = this.themeService.theme() === 'dark';

    // Smooth spring-follow interpolation
    const targetStrength = this.isPointerActive ? 1 : 0;
    this.activeStrength += (targetStrength - this.activeStrength) * 0.08;

    if (!this.reducedMotion) {
      this.cursorX += (this.targetX - this.cursorX) * 0.16;
      this.cursorY += (this.targetY - this.cursorY) * 0.16;
      this.trailX += (this.targetX - this.trailX) * 0.065;
      this.trailY += (this.targetY - this.trailY) * 0.065;
    } else {
      this.cursorX = this.targetX;
      this.cursorY = this.targetY;
      this.trailX = this.targetX;
      this.trailY = this.targetY;
    }

    ctx.clearRect(0, 0, this.width, this.height);

    const grid = this.GRID_SIZE;
    const scrollOffset = -(window.scrollY % grid);

    // 1. Subtle Base Architectural Grid (always present across entire page)
    ctx.beginPath();
    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.032)' : 'rgba(15, 23, 42, 0.042)';
    ctx.lineWidth = 1;

    for (let x = 0; x <= this.width; x += grid) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, this.height);
    }
    for (let y = scrollOffset; y <= this.height; y += grid) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(this.width, y + 0.5);
    }
    ctx.stroke();

    // 2. Trailing Dual-Tone Aurora Glow + Illuminated Grid & Crosshair Nodes around Cursor
    if (this.activeStrength > 0.01) {
      const s = this.activeStrength;

      // Secondary trailing cyan/violet ambient aurora halo
      const trailGrad = ctx.createRadialGradient(
        this.trailX,
        this.trailY,
        0,
        this.trailX,
        this.trailY,
        340
      );
      if (isDark) {
        trailGrad.addColorStop(0, `rgba(56, 189, 248, ${0.11 * s})`);
        trailGrad.addColorStop(0.45, `rgba(124, 58, 237, ${0.07 * s})`);
        trailGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        trailGrad.addColorStop(0, `rgba(79, 70, 229, ${0.09 * s})`);
        trailGrad.addColorStop(0.5, `rgba(6, 182, 212, ${0.05 * s})`);
        trailGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = trailGrad;
      ctx.beginPath();
      ctx.arc(this.trailX, this.trailY, 340, 0, Math.PI * 2);
      ctx.fill();

      // Primary crisp indigo cursor spotlight
      const mainGrad = ctx.createRadialGradient(
        this.cursorX,
        this.cursorY,
        0,
        this.cursorX,
        this.cursorY,
        210
      );
      if (isDark) {
        mainGrad.addColorStop(0, `rgba(129, 140, 248, ${0.15 * s})`);
        mainGrad.addColorStop(0.55, `rgba(99, 102, 241, ${0.05 * s})`);
        mainGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        mainGrad.addColorStop(0, `rgba(99, 102, 241, ${0.11 * s})`);
        mainGrad.addColorStop(0.6, `rgba(56, 189, 248, ${0.04 * s})`);
        mainGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = mainGrad;
      ctx.beginPath();
      ctx.arc(this.cursorX, this.cursorY, 210, 0, Math.PI * 2);
      ctx.fill();

      // Illuminated Grid Lines & Glowing "+" Intersection Nodes inside LIGHT_RADIUS
      const radius = this.LIGHT_RADIUS;
      const startCol = Math.max(0, Math.floor((this.cursorX - radius) / grid) * grid);
      const endCol = Math.min(this.width, Math.ceil((this.cursorX + radius) / grid) * grid);
      const startRow = Math.floor((this.cursorY - radius - scrollOffset) / grid) * grid + scrollOffset;
      const endRow = Math.ceil((this.cursorY + radius - scrollOffset) / grid) * grid + scrollOffset;

      // Illuminated vertical & horizontal segments clipped by radial distance
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.cursorX, this.cursorY, radius, 0, Math.PI * 2);
      ctx.clip();

      const lineGrad = ctx.createRadialGradient(
        this.cursorX,
        this.cursorY,
        0,
        this.cursorX,
        this.cursorY,
        radius
      );
      if (isDark) {
        lineGrad.addColorStop(0, `rgba(129, 140, 248, ${0.34 * s})`);
        lineGrad.addColorStop(0.5, `rgba(56, 189, 248, ${0.16 * s})`);
        lineGrad.addColorStop(1, 'rgba(99, 102, 241, 0)');
      } else {
        lineGrad.addColorStop(0, `rgba(79, 70, 229, ${0.26 * s})`);
        lineGrad.addColorStop(0.55, `rgba(6, 182, 212, ${0.12 * s})`);
        lineGrad.addColorStop(1, 'rgba(79, 70, 229, 0)');
      }

      ctx.beginPath();
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 1;
      for (let x = startCol; x <= endCol; x += grid) {
        ctx.moveTo(x + 0.5, startRow);
        ctx.lineTo(x + 0.5, endRow);
      }
      for (let y = startRow; y <= endRow; y += grid) {
        ctx.moveTo(startCol, y + 0.5);
        ctx.lineTo(endCol, y + 0.5);
      }
      ctx.stroke();

      // Highlight nearest grid cell fill subtly
      const cellX = Math.floor(this.cursorX / grid) * grid;
      const cellY = Math.floor((this.cursorY - scrollOffset) / grid) * grid + scrollOffset;
      ctx.fillStyle = isDark
        ? `rgba(129, 140, 248, ${0.08 * s})`
        : `rgba(79, 70, 229, ${0.06 * s})`;
      ctx.fillRect(cellX + 1, cellY + 1, grid - 1, grid - 1);

      // Glowing "+" crosshairs at nearby grid intersections
      for (let x = startCol; x <= endCol; x += grid) {
        for (let y = startRow; y <= endRow; y += grid) {
          const dx = x - this.cursorX;
          const dy = y - this.cursorY;
          const dist = Math.hypot(dx, dy);
          if (dist < radius * 0.85) {
            const intensity = Math.pow(1 - dist / (radius * 0.85), 1.6) * s;
            const arm = 2.5 + intensity * 3.5;
            ctx.strokeStyle = isDark
              ? `rgba(165, 180, 252, ${0.75 * intensity})`
              : `rgba(79, 70, 229, ${0.65 * intensity})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(x + 0.5 - arm, y + 0.5);
            ctx.lineTo(x + 0.5 + arm, y + 0.5);
            ctx.moveTo(x + 0.5, y + 0.5 - arm);
            ctx.lineTo(x + 0.5, y + 0.5 + arm);
            ctx.stroke();
          }
        }
      }

      ctx.restore();
    }

    // 3. Subtle Expanding Sonar Ripple on Click
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.radius += 5.5;
      r.alpha *= 0.93;
      if (r.alpha < 0.015) {
        this.ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = isDark
        ? `rgba(129, 140, 248, ${r.alpha})`
        : `rgba(79, 70, 229, ${r.alpha * 0.8})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  };
}
