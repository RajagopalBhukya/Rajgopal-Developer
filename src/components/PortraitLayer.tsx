export default function PortraitLayer({
  cyborg = false,
}: {
  cyborg?: boolean;
}) {
  return (
    <picture aria-hidden="true">
      <source media="(orientation: portrait) and (max-width: 1200px)" sizes="100vw" srcSet={cyborg ? "/media/img2-550.webp 550w, /media/img2.webp 941w" : "/media/img1-550.webp 550w, /media/img1.webp 941w"} />
      <img
        alt=""
        src={cyborg ? "/media/img4.webp" : "/media/img3.webp"}
        fetchPriority={cyborg ? "auto" : "high"}
        draggable={false}
      />
    </picture>
  );
}
