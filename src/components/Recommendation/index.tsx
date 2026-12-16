import type {ReactNode} from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from './styles.module.css';

/**
 * 建議區塊：標題前加上編號標籤（如 R1），內文以左側直線標示範圍。
 * 編號是標題的一部分，畫面上看到的與螢幕閱讀器讀到的一致。
 * id 同時作為跳轉錨點（如 #r1），並向 Docusaurus 登記以免誤報 broken anchor；
 * 編號由 id 轉成大寫（r1 → R1）。
 * 標題層級預設 h4（建議多位於 ### 小節下）；直接位於 ## 章節下時傳 level={3}，
 * 以免標題結構跳級。字級由 class 指定，層級不影響外觀。
 */
export default function Recommendation({
  id,
  title,
  level = 4,
  children,
}: {
  id: string;
  title: string;
  level?: 3 | 4;
  children: ReactNode;
}): ReactNode {
  useBrokenLinks().collectAnchor(id);
  const Heading = level === 3 ? 'h3' : 'h4';
  return (
    <div id={id} className={styles.recommendation}>
      <Heading className={styles.title}>
        <span className={styles.label}>{id.toUpperCase()}</span> {title}
      </Heading>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
