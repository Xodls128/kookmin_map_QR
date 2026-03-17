import "../css/haedaer.css";

export default function Header({ title = "Kookmin QR Map" }) {
  return (
    <header className="app-header">
      <h1 className="app-header__title">{title}</h1>
    </header>
  );
}