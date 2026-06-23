import { Component, OnInit, signal, HostListener, ViewChild, ElementRef, AfterViewInit, OnDestroy, NgZone } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { ApiService } from './services/api.service';
import { NgxSonnerToaster } from 'ngx-sonner';
import { filter } from 'rxjs';

// Lucide icons
import {
  LucideLayoutDashboard,
  LucideArrowLeftRight,
  LucideHistory,
  LucideBarChart2,
  LucideStar,
  LucideLogOut,
  LucideMenu,
  LucideX,
  LucideChevronDown,
  LucideWallet,
  LucideShield,
  LucideSearch,
  LucideSun,
  LucideMoon
} from '@lucide/angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    CommonModule,
    NgxSonnerToaster,
    // Lucide icons
    LucideLayoutDashboard,
    LucideArrowLeftRight,
    LucideHistory,
    LucideBarChart2,
    LucideStar,
    LucideLogOut,
    LucideMenu,
    LucideX,
    LucideChevronDown,
    LucideWallet,
    LucideShield,
    LucideSearch,
    LucideSun,
    LucideMoon
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {
  username = signal<string>('');
  currentRoute = signal<string>('');
  sidebarOpen = signal<boolean>(false);
  profileOpen = signal<boolean>(false);
  isDarkMode = signal<boolean>(false);

  readonly navItems = [
    { path: '/dashboard', label: 'Home', icon: 'layout-dashboard' },
    { path: '/transfer', label: 'Pay', icon: 'arrow-left-right' },
    { path: '/history', label: 'History', icon: 'history' },
    { path: '/accounts', label: 'Account', icon: 'user' },
    { path: '/rewards', label: 'Bonuses', icon: 'star' },
  ];

  constructor(
    public authService: AuthService,
    private api: ApiService,
    private router: Router,
    private ngZone: NgZone
  ) {}

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute.set(event.urlAfterRedirects || event.url);
      this.sidebarOpen.set(false);
      this.profileOpen.set(false);
      if (this.authService.isLoggedIn() && !this.username()) {
        this.loadUsername();
      }
    });

    if (this.authService.isLoggedIn()) {
      this.loadUsername();
    }

    // Initialize Dark Mode
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this.isDarkMode.set(true);
      document.documentElement.classList.add('dark');
    } else {
      this.isDarkMode.set(false);
      document.documentElement.classList.remove('dark');
    }
  }

  loadUsername() {
    this.api.getAccount().subscribe({
      next: (account: any) => {
        if (account) {
          this.username.set(account.holderName || account.username || 'User');
        }
      },
      error: () => this.username.set('User')
    });
  }

  get userInitials(): string {
    const name = this.username();
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.substring(0, 2).toUpperCase();
  }

  get pageTitle(): string {
    const route = this.currentRoute();
    if (route.startsWith('/dashboard')) return 'Home';
    if (route.startsWith('/transfer')) return 'Pay';
    if (route.startsWith('/history')) return 'Transaction History';
    if (route.startsWith('/accounts')) return 'Account';
    if (route.startsWith('/rewards')) return 'Bonuses';
    if (route.startsWith('/admin')) return 'Control Center';
    return 'STA$H';
  }

  get isAuthPage(): boolean {
    const route = this.currentRoute();
    return route === '/login' || route === '/register';
  }

  toggleSidebar() {
    this.sidebarOpen.update(v => !v);
  }

  closeSidebar() {
    this.sidebarOpen.set(false);
  }

  toggleProfile(event: Event) {
    event.stopPropagation();
    this.profileOpen.update(v => !v);
  }

  @HostListener('document:click')
  onDocumentClick() {
    this.profileOpen.set(false);
  }

  toggleDarkMode() {
    this.isDarkMode.update(v => !v);
    if (this.isDarkMode()) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }

  @HostListener('window:storage', ['$event'])
  onStorageChange(event: StorageEvent) {
    if (event.key === 'auth_token') {
      window.location.reload();
    }
  }

  logout() {
    this.username.set('');
    this.profileOpen.set(false);
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  @ViewChild('bgCanvas', { static: false }) bgCanvas!: ElementRef<HTMLCanvasElement>;
  private animationFrameId: number | null = null;

  ngAfterViewInit() {
    this.startCanvasAnimation();
  }

  ngOnDestroy() {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  startCanvasAnimation() {
    this.ngZone.runOutsideAngular(() => {
      const initAnimation = () => {
        if (!this.bgCanvas) {
          this.animationFrameId = requestAnimationFrame(initAnimation);
          return;
        }

        const canvas = this.bgCanvas.nativeElement;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resizeCanvas = () => {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const draw = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const t = Date.now() / 1000;
          const spacing = 24;

          ctx.fillStyle = 'rgba(0, 0, 0, 0.15)'; // faint black dashes
          ctx.font = '800 14px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          for (let y = spacing; y < canvas.height; y += spacing) {
            for (let x = spacing; x < canvas.width; x += spacing) {
              const angle = Math.sin(x * 0.005 + t) + Math.cos(y * 0.005 + t * 0.8);
              ctx.save();
              ctx.translate(x, y);
              ctx.rotate(angle);
              ctx.fillText('-', 0, 0);
              ctx.restore();
            }
          }

          this.animationFrameId = requestAnimationFrame(draw);
        };

        draw();
      };

      initAnimation();
    });
  }
}
