import { useEffect, useRef } from "react";

const compact = "(max-width: 800px), (max-height: 520px)";
const groupSize = 8;
const groupCount = 24;

// Each sheet contains eight successive frames in a four-column grid.
export default function FilmFrames({ frame }: { frame: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const desired = useRef(frame);
  const refresh = useRef<() => void>(() => {});
  useEffect(() => {
    const surface = canvas.current!;
    const context = surface.getContext("2d");
    if (!context) return;
    const media = window.matchMedia(compact);
    const cache = new Map<number, HTMLImageElement>();
    let generation = 0;
    let previous = -1;
    let direction = 1;
    let disposed = false;
    function load(group: number) {
      if (group < 0 || group >= groupCount || cache.has(group)) return;
      const image = new Image(),
        version = generation;
      cache.set(group, image);
      image.decoding = "async";
      image.onload = () => {
        if (
          !disposed &&
          version === generation &&
          Math.floor(desired.current / groupSize) === group
        )
          paint();
      };
      image.onerror = () => {
        if (cache.get(group) === image) cache.delete(group);
      };
      image.src =
        "/media/skills-frames/" +
        (media.matches ? "compact" : "wide") +
        "/" +
        String(group).padStart(2, "0") +
        ".webp";
    }
    function paint() {
      const current = desired.current,
        group = Math.floor(current / groupSize);
      if (previous !== current) {
        direction = current < previous ? -1 : 1;
        previous = current;
      }
      for (const key of cache.keys())
        if (Math.abs(group - key) > 1) cache.delete(key);
      load(group);
      const image = cache.get(group);
      if (!image?.complete || !image.naturalWidth) return;
      const width = image.naturalWidth / 4,
        height = image.naturalHeight / 2,
        cell = current % groupSize;
      if (surface.width !== width || surface.height !== height) {
        surface.width = width;
        surface.height = height;
      }
      context!.drawImage(
        image,
        (cell % 4) * width,
        Math.floor(cell / 4) * height,
        width,
        height,
        0,
        0,
        width,
        height,
      );
      surface.dataset.frame = String(current);
      load(group + direction);
      load(group - direction);
    }
    function resize() {
      generation++;
      cache.clear();
      paint();
    }
    refresh.current = paint;
    paint();
    if (media.addEventListener) media.addEventListener("change", resize);
    else media.addListener(resize);
    window.addEventListener("online", paint);
    return () => {
      disposed = true;
      refresh.current = () => {};
      cache.clear();
      if (media.removeEventListener)
        media.removeEventListener("change", resize);
      else media.removeListener(resize);
      window.removeEventListener("online", paint);
    };
  }, []);
  useEffect(() => {
    desired.current = frame;
    refresh.current();
  }, [frame]);
  return (
    <canvas
      ref={canvas}
      width="768"
      height="432"
      className="skill-bg frames"
      aria-hidden="true"
    />
  );
}
