import type {ReactNode} from 'react';
import styles from './styles.module.css';

// 規範性用語：children 為譯文用字；k 為對應的原文關鍵字，僅供撰稿與校對對照，不顯示於頁面
type Key = 'SHALL' | 'SHALL NOT' | 'SHOULD' | 'SHOULD NOT' | 'MAY';

export default function Req({children}: {k: Key; children: ReactNode}) {
  return <Term>{children}</Term>;
}

// 規範用語外觀；「標記方式」說明中的中英文用語直接使用
export function Term({children}: {children: ReactNode}) {
  return <strong className={styles.term}>{children}</strong>;
}
