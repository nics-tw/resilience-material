import React, {type ReactNode, useLayoutEffect} from 'react';
import {flushSync} from 'react-dom';
import {useLocation} from '@docusaurus/router';
import {
  useNavbarMobileSidebar,
  useNavbarSecondaryMenu,
} from '@docusaurus/theme-common/internal';
import {useLayoutDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import DocSidebarNavbarItem from '@theme-original/NavbarItem/DocSidebarNavbarItem';
import type {Props} from '@theme/NavbarItem/DocSidebarNavbarItem';

let pendingOpenPath: string | null = null;

function useReopenAfterLayoutChange(): void {
  const {pathname} = useLocation();
  const mobileSidebar = useNavbarMobileSidebar();

  useLayoutEffect(() => {
    if (pendingOpenPath === null) {
      return;
    }
    if (pathname !== pendingOpenPath) {
      pendingOpenPath = null;
      return;
    }
    pendingOpenPath = null;
    if (!mobileSidebar.shown) {
      mobileSidebar.toggle();
    }
  }, [pathname, mobileSidebar]);
}

export default function DocSidebarNavbarItemWrapper(props: Props): ReactNode {
  const {pathname} = useLocation();
  const mobileSidebar = useNavbarMobileSidebar();
  const secondaryMenu = useNavbarSecondaryMenu();
  const sidebarPath = useLayoutDocsSidebar(props.sidebarId, props.docsPluginId)
    .link?.path;
  useReopenAfterLayoutChange();

  if (!props.mobile) {
    return <DocSidebarNavbarItem {...props} />;
  }

  // 已有文章選單時以關閉再開啟觸發 Docusaurus 重新顯示文章選單
  const handleClick = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    if (!secondaryMenu.content) {
      if (sidebarPath && sidebarPath !== pathname) {
        pendingOpenPath = sidebarPath;
      }
      return;
    }
    e.preventDefault();
    flushSync(() => mobileSidebar.toggle());
    flushSync(() => mobileSidebar.toggle());
    const close = document.querySelector('.navbar-sidebar--show .navbar-sidebar__close');
    if (close instanceof HTMLElement) {
      close.focus();
    }
  };

  return <DocSidebarNavbarItem {...props} onClick={handleClick} />;
}
