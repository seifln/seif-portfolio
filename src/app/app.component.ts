import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CERTIFICATIONS,
  ENTERPRISE_CASE_STUDIES,
  EnterpriseCaseStudy,
  FEATURED_PROJECTS,
  IMPACT_METRICS,
  JOURNEY_TIMELINE,
  MARQUEE_STACK,
  PORTFOLIO_PROFILE,
  SKILLS_LIST,
} from './data/portfolio.data';
import { ThemeService } from './services/theme.service';
import { InteractiveBackdropComponent } from './components/interactive-backdrop.component';

gsap.registerPlugin(ScrollTrigger);

type ProjectFilter = 'all' | 'dotnet' | 'angular' | 'fullstack';
type SkillFilter = 'all' | 'backend' | 'database' | 'frontend' | 'ai-devops';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, InteractiveBackdropComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('portfolioRoot', { static: true })
  portfolioRoot!: ElementRef<HTMLElement>;

  readonly themeService = inject(ThemeService);

  readonly profile = PORTFOLIO_PROFILE;
  readonly marqueeItems = MARQUEE_STACK;
  readonly metrics = IMPACT_METRICS;
  readonly caseStudies = ENTERPRISE_CASE_STUDIES;
  readonly projects = FEATURED_PROJECTS;
  readonly journey = JOURNEY_TIMELINE;
  readonly skills = SKILLS_LIST;
  readonly certifications = CERTIFICATIONS;

  readonly gpsSignals = [
    'OS Mock',
    'Altitude',
    'Zero-Jitter',
    'Cell Tower',
    'Velocity',
    'DOM Tamper',
    'EXIF Meta',
  ];

  readonly navItems = [
    { id: 'work', label: 'Systems' },
    { id: 'projects', label: 'Projects' },
    { id: 'stack', label: 'Stack' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ];

  readonly projectFilters: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'dotnet', label: '.NET / C#' },
    { id: 'angular', label: 'Angular' },
    { id: 'fullstack', label: 'Full-Stack' },
  ];

  readonly skillFilters: { id: SkillFilter; label: string }[] = [
    { id: 'all', label: 'All Stack' },
    { id: 'backend', label: 'Backend & .NET' },
    { id: 'database', label: 'SQL & Azure DBA' },
    { id: 'frontend', label: 'Frontend & UI' },
    { id: 'ai-devops', label: 'AI & DevOps' },
  ];

  readonly activeFilter = signal<ProjectFilter>('all');
  readonly activeSkillTab = signal<SkillFilter>('all');
  readonly selectedCaseStudy = signal<EnterpriseCaseStudy | null>(null);
  readonly activeSection = signal<string>('hero');
  readonly scrollProgress = signal<number>(0);
  readonly mobileMenuOpen = signal<boolean>(false);
  readonly emailCopied = signal<boolean>(false);
  readonly currentYear = new Date().getFullYear();

  // Animated KPI counter values driven by GSAP (100% zoneless-safe via Signals!)
  readonly animatedCounts = signal<number[]>(IMPACT_METRICS.map((m) => m.targetNumber));

  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all' ? this.projects : this.projects.filter((p) => p.category === filter);
  });

  readonly filteredSkills = computed(() => {
    const tab = this.activeSkillTab();
    return tab === 'all' ? this.skills : this.skills.filter((s) => s.category === tab);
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

    const sectionIds = ['hero', 'work', 'projects', 'stack', 'journey', 'contact'];
    const offset = scrollTop + 200;
    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const el = document.getElementById(sectionIds[i]);
      if (el && el.offsetTop <= offset) {
        this.activeSection.set(sectionIds[i]);
        break;
      }
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.selectedCaseStudy()) {
      this.closeCaseStudy();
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
      // 1. Hero kinetic entrance
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      heroTl
        .from('.hero-stagger', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          clearProps: 'transform,opacity',
        })
        .from(
          '.hero-console',
          {
            y: 32,
            scale: 0.96,
            opacity: 0,
            duration: 0.9,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        .from(
          '.telemetry-fill',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 1.1,
            stagger: 0.12,
            ease: 'power3.out',
          },
          '-=0.45'
        );

      // 2. Animated KPI Counters (replays cleanly in both scroll directions)
      const counterTrigger = this.portfolioRoot.nativeElement.querySelector('.metrics-strip');
      if (counterTrigger) {
        let counterTweens: gsap.core.Tween[] = [];
        const runCounters = () => {
          counterTweens.forEach((t) => t.kill());
          counterTweens = [];
          const state = this.metrics.map(() => ({ val: 0 }));
          this.animatedCounts.set(this.metrics.map(() => 0));
          this.metrics.forEach((metric, index) => {
            const tween = gsap.to(state[index], {
              val: metric.targetNumber,
              duration: 1.1,
              delay: index * 0.06,
              ease: 'power3.out',
              onUpdate: () => {
                this.animatedCounts.update((arr) => {
                  const next = [...arr];
                  next[index] = Math.round(state[index].val);
                  return next;
                });
              },
            });
            counterTweens.push(tween);
          });
        };

        ScrollTrigger.create({
          trigger: counterTrigger,
          start: 'top 90%',
          end: 'bottom 10%',
          onEnter: runCounters,
          onEnterBack: runCounters,
        });
      }

      // 3. Bidirectional Bento & Section Reveals (smoothly unfolds scrolling down AND up, zero CSS snap)
      const revealEls = gsap.utils.toArray<HTMLElement>('.gsap-reveal');
      revealEls.forEach((el) => {
        gsap.fromTo(
          el,
          {
            y: 34,
            scale: 0.97,
            opacity: 0,
            willChange: 'transform, opacity',
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.68,
            ease: 'power3.out',
            overwrite: 'auto',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });

      // 4. SQL Before/After bar chart growth animation (bidirectional)
      const sqlBars = gsap.utils.toArray<HTMLElement>('.sql-bar-grow');
      sqlBars.forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.95,
            ease: 'power3.out',
            overwrite: 'auto',
            scrollTrigger: {
              trigger: bar,
              start: 'top 92%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });

      // 5. Journey timeline glowing beam draw (already bidirectional via scrub)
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
              start: 'top 78%',
              end: 'bottom 68%',
              scrub: 0.45,
            },
          }
        );
      }

      // Ensure accurate trigger math after web fonts/layout settle
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, this.portfolioRoot.nativeElement);
  }

  ngOnDestroy(): void {
    this.gsapCtx?.revert();
    if (this.copyTimeoutId) {
      clearTimeout(this.copyTimeoutId);
    }
  }

  onCardMouseMove(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement | null;
    if (!target) {
      return;
    }
    const rect = target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    target.style.setProperty('--mouse-x', `${x}px`);
    target.style.setProperty('--mouse-y', `${y}px`);
  }

  openCaseStudy(item: EnterpriseCaseStudy): void {
    this.selectedCaseStudy.set(item);
    document.body.style.overflow = 'hidden';
  }

  closeCaseStudy(): void {
    this.selectedCaseStudy.set(null);
    document.body.style.overflow = '';
  }

  setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
    setTimeout(() => ScrollTrigger.refresh(), 60);
  }

  setSkillTab(tab: SkillFilter): void {
    this.activeSkillTab.set(tab);
    setTimeout(() => ScrollTrigger.refresh(), 60);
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
