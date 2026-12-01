import "./Logo.css";

export default function Logo({ src, alt, text }) {
  return (
    <a href="/" className="logo">
      <img src={src} alt={alt} className="logo-img" />
      {text && <span className="logo-text">{text}</span>}
    </a>
  );
}
