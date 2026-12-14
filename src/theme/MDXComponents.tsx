/**
 * 擴充 MDX 可用元件：提供會向 Docusaurus 登記 id 的手寫錨點。
 *
 * Docusaurus 的 broken anchor 檢查只認得 Markdown 標題與主動登記的 id。
 * 文章內以 HTML 直接寫的 id（圖、參考文獻、譯注、不進目錄的小標）不在其中，
 * build 時會被誤報為 broken anchor，因此改由以下元件呼叫 collectAnchor 登記。
 */
import React, {type ReactNode} from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Recommendation from '@site/src/components/Recommendation';
import Box from '@site/src/components/Box';

// 非標題位置的跳轉目標；scrollMarginTop 用來避開固定在頁首的 navbar
function Anchor({id}: {id: string}): ReactNode {
  useBrokenLinks().collectAnchor(id);
  return (
    <span
      id={id}
      style={{
        display: 'block',
        scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)',
      }}
    />
  );
}

// 可被連結、但不列入右側目錄的 h4 小標（Markdown 的 #### 會進目錄）
function AnchorH4({id, children}: {id: string; children: ReactNode}): ReactNode {
  useBrokenLinks().collectAnchor(id);
  return (
    <h4
      id={id}
      style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>
      {children}
    </h4>
  );
}

export default {
  ...MDXComponents,
  Anchor,
  AnchorH4,
  Recommendation,
  Box,
};
