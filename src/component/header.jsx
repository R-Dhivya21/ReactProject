export default function Header({ onMenuClick }) {
  return (
    <header className="header">
      <button
        className="menu-btn"
        onClick={onMenuClick}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      <h1></h1>
    </header>
  );
}
