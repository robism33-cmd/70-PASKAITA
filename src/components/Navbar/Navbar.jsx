import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__top">
        <h1>Mano Puslapis</h1>
      </div>

      <ul className="navbar__links">
        <li>
          <a href="#pradzia">Pradžia</a>
        </li>
        <li>
          <a href="#paslaugos">Paslaugos</a>
        </li>
        <li>
          <a href="#apie-mus">Apie mus</a>
        </li>
        <li>
          <a href="#kontaktai">Kontaktai</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
