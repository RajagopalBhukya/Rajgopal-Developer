import { useCallback, useEffect, useState } from "react";
import type { RefObject } from "react";
const lastFrame = 191;
export default function useFilmScroll(
  section: RefObject<HTMLElement | null>,
  scene: RefObject<HTMLDivElement | null>,
  count: number,
  calm: boolean,
) {
  const [frame, setFrame] = useState(0);
  const [chapter, setChapter] = useState(0);
  const bounds = useCallback(() => {
    const s = section.current!,
      stage = scene.current!;
    const inset = parseFloat(getComputedStyle(stage).top) || 0;
    return {
      start: s.getBoundingClientRect().top + window.scrollY - inset,
      travel: Math.max(1, s.offsetHeight - stage.offsetHeight),
    };
  }, [section, scene]);
  useEffect(() => {
    if (calm) return;
    let raf = 0;
    function update() {
      raf = 0;
      const { start, travel } = bounds();
      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY - start) / travel),
      );
      setChapter(Math.min(count - 1, Math.floor(progress * count)));
      setFrame(Math.round(progress * lastFrame));
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(update);
    }
    const ro =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(schedule)
        : null;
    ro?.observe(section.current!);
    ro?.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    update();
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [bounds, calm, count, section]);
  function choose(i: number) {
    if (calm) {
      setChapter(i);
      return;
    }
    const { start, travel } = bounds();
    window.scrollTo({
      top: start + ((i + 0.5) * travel) / count,
      behavior: "smooth",
    });
  }
  return { chapter, choose, frame };
}
