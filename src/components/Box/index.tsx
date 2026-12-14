import type {ReactNode} from 'react';
import Admonition from '@theme/Admonition';
import styles from './styles.module.css';

/**
 * 無圖示的方框（特例）：沿用 Docusaurus note 提示框的預設樣式，
 * 為符合原文版面而不顯示圖示。目前用於 OECD 譯文的 Box 1.1、2.1、2.2。
 * 全站的 ::: 提示框不受影響，仍顯示預設圖示。
 */
export default function Box({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}): ReactNode {
  return (
    <Admonition type="note" title={title} icon={null} className={styles.box}>
      {children}
    </Admonition>
  );
}
