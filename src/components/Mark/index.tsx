import React, {useState} from 'react';
import useInView from '../useInView';
import styles from './styles.module.css';

/** The logo's two halves come together into one D. Point at it and they open and close again. */
export default function Mark(): React.ReactElement {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [open, setOpen] = useState(false);
  return (
    <div ref={ref} className={styles.mark} data-closed={seen && !open} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <svg viewBox="-6 0 78 64" role="img" aria-label="Deal Desk">
        <path className={styles.stem} d="M8 6h15v52H8z" />
        <path className={styles.bowl} d="M27 6h3c16 0 27 10.5 27 26S46 58 30 58h-3z" />
      </svg>
    </div>
  );
}
