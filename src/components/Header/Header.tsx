import "./Header.scss";

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">SpeakUp</div>

        <nav className="nav">
          <a href="#">Home</a>
          <a href="#">Sobre</a>
          <a href="#">Cursos</a>
          <a href="#">Plataforma</a>
          <a href="#">Blog</a>
        </nav>

        <div className="actions">
          <a href="#" className="signup">Sign up</a>
          <button className="login">Log in</button>
        </div>
      </div>
    </header>
  );
}