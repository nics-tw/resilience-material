import React, {type ReactNode, useEffect, useRef} from 'react';
import {
  useNavbarMobileSidebar,
  useNavbarSecondaryMenu,
} from '@docusaurus/theme-common/internal';
import MobileSidebar from '@theme-original/Navbar/MobileSidebar';

function isFocusLostWithin(selector: string): boolean {
  const active = document.activeElement;
  return !active || active === document.body || !!active.closest(selector);
}

function isInternalNavigation(e: MouseEvent): boolean {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
    return false;
  }
  const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
  if (!(link instanceof HTMLAnchorElement) || link.target === '_blank') {
    return false;
  }
  const url = new URL(link.href);
  return url.origin === location.origin && url.pathname !== location.pathname;
}

function useRestoreMobileSidebarFocus(): void {
  const {shown} = useNavbarMobileSidebar();
  const {shown: secondaryShown} = useNavbarSecondaryMenu();
  const prevShown = useRef(shown);
  const prevSecondaryShown = useRef(secondaryShown);
  const navigating = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      navigating.current = isInternalNavigation(e);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    const wasShown = prevShown.current;
    prevShown.current = shown;
    const wasNavigating = navigating.current;
    navigating.current = false;
    if (!wasShown || shown || wasNavigating) {
      return undefined;
    }
    const frame = requestAnimationFrame(() => {
      if (isFocusLostWithin('.navbar-sidebar')) {
        document.querySelector<HTMLElement>('.navbar__toggle')?.focus();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [shown]);

  useEffect(() => {
    const wasSecondaryShown = prevSecondaryShown.current;
    prevSecondaryShown.current = secondaryShown;
    if (!wasSecondaryShown || secondaryShown) {
      return undefined;
    }
    const frame = requestAnimationFrame(() => {
      if (document.querySelector('.navbar-sidebar--show') && isFocusLostWithin('[inert]')) {
        document
          .querySelector<HTMLElement>('.navbar-sidebar__item:not([inert]) :is(a[href], button)')
          ?.focus();
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [secondaryShown]);
}

export default function MobileSidebarWrapper(): ReactNode {
  useRestoreMobileSidebarFocus();
  return <MobileSidebar />;
}
