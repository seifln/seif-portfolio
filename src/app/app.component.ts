import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  AfterViewInit,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AI_ARCHITECTURE_HIGHLIGHT,
  CERTIFICATIONS,
  ENTERPRISE_CASE_STUDIES,
  FEATURED_PROJECTS,
  IMPACT_METRICS,
  JOURNEY_TIMELINE,
  PORTFOLIO_PROFILE,
  SKILL_GROUPS,
} from './data/portfolio.data';
import { ThemeService } from './services/theme.service';

gsap.registerPlugin(ScrollTrigger);

type ProjectFilter = 'all' | 'dotnet' | 'angular' | 'fullstack';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('portfolioRoot', { static: true })
  portfolioRoot!: ElementRef<HTMLElement>;

  readonly themeService = inject(ThemeService);

  readonly profile = PORTFOLIO_PROFILE;
  readonly metrics = IMPACT_METRICS;
  readonly caseStudies = ENTERPRISE_CASE_STUDIES;
  readonly aiHighlight = AI_ARCHITECTURE_HIGHLIGHT;
  readonly projects = FEATURED_PROJECTS;
  readonly journey = JOURNEY_TIMELINE;
  readonly skillGroups = SKILL_GROUPS;
  readonly certifications = CERTIFICATIONS;

  readonly navItems = [
    { id: 'work', label: 'Work' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'stack', label: 'Stack' },
    { id: 'credentials', label: 'Credentials' },
    { id: 'contact', label: 'Contact' },
  ];

  readonly projectFilters: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'dotnet', label: '.NET / C#' },
    { id: 'angular', label: 'Angular 19' },
    { id: 'fullstack', label: 'Full-Stack' },
  ];

  readonly activeFilter = signal<ProjectFilter>('all');
  readonly activeSection = signal<string>('hero');
  readonly scrollProgress = signal<number>(0);
  readonly mobileMenuOpen = signal<boolean>(false);
  readonly emailCopied = signal<boolean>(false);
  readonly currentYear = new Date().getFullYear();

  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.projects;
    }
    return this.projects.filter((p) => p.category === filter);
  });

  private gsapCtx?: gsap.Context;
  private copyTimeoutId?: ReturnType<typeof setTimeout>;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop || 0;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const progress = scrollHeight > 0 ? Math.min(100, (scrollTop / scrollHeight) * 100) : 0;
    this.scrollProgress.set(progress);

    const sectionIds = ['hero', 'work', 'projects', 'journey', 'stack', 'credentials', 'contact'];
    const offset = scrollTop + 180;
    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const el = document.getElementById(sectionIds[i]);
      if (el && el.offsetTop <= offset) {
        this.activeSection.set(sectionIds[i]);
        break;
      }
    }
  }

  ngAfterViewInit(): void {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return;
    }

    this.gsapCtx = gsap.context(() => {
      // Crisp Hero Entrance
      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Scroll-triggered reveal for section headers & cards
      const revealEls = gsap.utils.toArray<HTMLElement>('.gsap-reveal');
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Journey timeline vertical line draw
      const timelineLine = this.portfolioRoot.nativeElement.querySelector('.timeline-progress');
      if (timelineLine) {
        gsap.fromTo(
          timelineLine,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-container',
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.4,
            },
          }
        );
      }
    }, this.portfolioRoot.nativeElement);
  }

  ngOnDestroy(): void {
    this.gsapCtx?.revert();
    if (this.copyTimeoutId) {
      clearTimeout(this.copyTimeoutId);
    }
  }

  setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.emailCopied.set(true);
      if (this.copyTimeoutId) {
        clearTimeout(this.copyTimeoutId);
      }
      this.copyTimeoutId = setTimeout(() => this.emailCopied.set(false), 2400);
    } catch {
      window.location.href = `mailto:${this.profile.email}`;
    }
  }
}
