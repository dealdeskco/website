import {useEffect, useRef, useState} from 'react';

/** True once the element has been reached. IntersectionObserver alone can be deferred indefinitely
 *  in a throttled tab, so a geometry check on scroll and once after load backs it up. */
export default function useInView<T extends HTMLElement>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.88 && r.bottom > 0) setSeen(true);
    };
    const t = window.setTimeout(check, 700);
    window.addEventListener('scroll', check, {passive: true});
    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), {threshold: 0.4});
      io.observe(el);
    }
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('scroll', check);
      io?.disconnect();
    };
  }, [seen]);
  return [ref, seen];
}
