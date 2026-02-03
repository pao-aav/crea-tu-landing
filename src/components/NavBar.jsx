import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav style={{ display: "flex", alignItems: "center", gap: "16px", padding: "12px 16px" }}>
      <h2 style={{ margin: 0 }}>Mi Tienda</h2>

      <a href="#">Inicio</a>
      <a href="#">Productos</a>
      <a href="#">Contacto</a>

      <div style={{ marginLeft: "auto" }}>
        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;
