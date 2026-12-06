export default function SocialLink({
  name,
  icon,
  url,
}: {
  name: string;
  icon: string;
  url: string;
}) {
  return (
    <a
      className="social-link"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img width="18" height="18" src={"/icons/" + icon + ".svg"} alt="" />
      {name}
    </a>
  );
}
