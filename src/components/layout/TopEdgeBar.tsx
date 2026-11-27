'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import {
  CloseIcon,
  CodeIcon,
  FolderIcon,
  GraduationCapIcon,
  HomeIcon,
  MailIcon,
  MenuIcon,
  UserIcon,
} from '@/components/ui/EditorialIcons';
import styles from './TopEdgeBar.module.css';

interface NavItem {
  label: string;
  href: string;
  sectionId: 'home' | 'about' | 'skills' | 'projects' | 'journey' | 'contact';
  icon: 'home' | 'about' | 'skills' | 'projects' | 'education' | 'contact';
}

const PILL_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/#home', sectionId: 'home', icon: 'home' },
  { label: 'About', href: '/#about', sectionId: 'about', icon: 'about' },
  { label: 'Skills', href: '/#skills', sectionId: 'skills', icon: 'skills' },
  { label: 'Projects', href: '/#projects', sectionId: 'projects', icon: 'projects' },
  { label: 'Journey', href: '/#journey', sectionId: 'journey', icon: 'education' },
  { label: 'Contact', href: '/#contact', sectionId: 'contact', icon: 'contact' },
];

function NavIcon({ icon }: { icon: NavItem['icon'] }) {
  switch (icon) {
    case 'home':
      return <HomeIcon size={15} />;
    case 'about':
      return <UserIcon size={15} />;
    case 'skills':
      return <CodeIcon size={15} />;
    case 'projects':
      return <FolderIcon size={15} />;
    case 'education':
      return <GraduationCapIcon size={15} />;
    case 'contact':
      return <MailIcon size={15} />;
  }
}

function resolveRouteSectionHref(pathname: string): string {
  if (pathname === '/projects' || pathname.startsWith('/projects/')) {
    return '/#projects';
  }
  if (pathname === '/about') return '/#about';
  if (pathname === '/skills') return '/#skills';
  if (pathname === '/journey') return '/#journey';
  if (pathname === '/contact') return '/#contact';
  return '/#home';
}

export function TopEdgeBar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSectionHref, setActiveSectionHref] = useState<string>('/#home');
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const navListRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const activeHref = pathname === '/' ? activeSectionHref : resolveRouteSectionHref(pathname);

  // Scroll spy on Home page using IntersectionObserver
  useEffect(() => {
    if (pathname !== '/') return;

    const sectionIds = PILL_NAV_ITEMS.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        if (window.scrollY < 80) {
          setActiveSectionHref('/#home');
          return;
        }

        let bestId: string | null = null;
        let bestRatio = 0;
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSectionHref(`/#${bestId}`);
        }
      },
      {
        rootMargin: '-20% 0px -50% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  // Measure active link for smooth sliding pill indicator
  useLayoutEffect(() => {
    const updateIndicator = () => {
      const listEl = navListRef.current;
      const activeEl = linkRefs.current[activeHref];
      if (!listEl || !activeEl) return;
      const listRect = listEl.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      setIndicator({
        left: activeRect.left - listRect.left,
        width: activeRect.width,
      });
    };

    const rafId = window.requestAnimationFrame(updateIndicator);
    window.addEventListener('resize', updateIndicator);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [activeHref]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (e?: React.MouseEvent<HTMLAnchorElement>, item?: NavItem) => {
    setMobileMenuOpen(false);
    if (pathname === '/' && item && e) {
      const target = document.getElementById(item.sectionId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSectionHref(item.href);
        window.history.replaceState(null, '', item.href);
      }
    }
  };

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.desktopRow}>
          <Link
            href="/#home"
            className={styles.brandBadge}
            aria-label="Rishi Jha — Home"
            onClick={(e) => handleNavClick(e, PILL_NAV_ITEMS[0])}
          >
            <Image
              src="/images/rj-primary.svg"
              alt=""
              width={24}
              height={24}
              className={styles.logoImg}
            />
            <span className={styles.brandWordmark}>Rishi Jha</span>
          </Link>

          <nav className={styles.pillNav} aria-label="Primary Navigation">
            <ul ref={navListRef} className={styles.navList}>
              {indicator ? (
                <span
                  aria-hidden="true"
                  className={styles.activeIndicator}
                  style={{
                    width: `${indicator.width}px`,
                    transform: `translateX(${indicator.left}px)`,
                  }}
                />
              ) : null}

              {PILL_NAV_ITEMS.map((item) => {
                const active = activeHref === item.href;
                return (
                  <li key={item.href} className={styles.navItem}>
                    <Link
                      ref={(el) => {
                        linkRefs.current[item.href] = el;
                      }}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className={
                        active
                          ? indicator
                            ? `${styles.navLink} ${styles.navLinkActiveText}`
                            : `${styles.navLink} ${styles.navLinkActive}`
                          : styles.navLink
                      }
                      aria-current={active ? 'page' : undefined}
                    >
                      <NavIcon icon={item.icon} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className={styles.desktopRight}>
            <ThemeToggle />
          </div>
        </div>

        <div className={styles.mobileBar}>
          <Link
            href="/#home"
            className={styles.wordmark}
            onClick={(e) => handleNavClick(e, PILL_NAV_ITEMS[0])}
          >
            <Image
              src="/images/rj-primary.svg"
              alt=""
              width={22}
              height={22}
              className={styles.logoImg}
            />
            <span>Rishi Jha</span>
          </Link>

          <div className={styles.mobileActions}>
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-studio-nav"
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </Container>

      {mobileMenuOpen ? (
        <nav
          id="mobile-studio-nav"
          className={styles.mobileNav}
          aria-label="Mobile Navigation"
        >
          <Container>
            <ul className={styles.mobileNavList}>
              {PILL_NAV_ITEMS.map((item) => {
                const active = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={
                        active
                          ? `${styles.mobileNavLink} ${styles.mobileNavLinkActive}`
                          : styles.mobileNavLink
                      }
                      aria-current={active ? 'page' : undefined}
                      onClick={(e) => handleNavClick(e, item)}
                    >
                      <NavIcon icon={item.icon} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
