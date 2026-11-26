import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import "../styles/MainHome.css";
//import "../styles/Nav.css";
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();

  const [navH, setnavH] = useState(false);

  function cambioNav() {
    setnavH(!navH);
  }

  function Redireccionar(direccion) {
    console.log(direccion);
    navigate(direccion);
  }

  return (
    <>
      <section className="NavBarHome" maxWidth="false">
        <article className=" container_logo">
          <img
            src="/images/Logo.png"
            width="100%"
            height="auto"
            alt="Logo de mi página"
          />

          <Button className="btnAbrir" onClick={cambioNav}>
            <MenuIcon className="btnCerrar" fontSize="large" />
          </Button>
        </article>

        <article
          disableGutters
          className={navH ? "NavBarOpciones" : "NavBarOpcioness"}
          id="nav"
        >
          <Button className="btnCerrar" onClick={cambioNav}>
            Cerrar
          </Button>

          <Button
            className="new_option_nav"
            onClick={() => {
              const direccion = "/";
              Redireccionar(direccion);
            }}
            title="inicio"
          >
            {" "}
            Inicio{" "}
          </Button>
          {/* <Button  className='new_option_nav' onClick={() => {const direccion = "/Cursos"; Redireccionar(direccion);}}  >Cursos</Button> */}
          <Button
            className="new_option_nav"
            onClick={() => {
              const direccion = "/Login";
              Redireccionar(direccion);
            }}
          >
            Login
          </Button>
          <Button
            className="new_option_nav"
            onClick={() => {
              const direccion = "/Nosotros";
              Redireccionar(direccion);
            }}
          >
            Nosotros
          </Button>


          <Button
            className="newbtnCrearCuenta"
            onClick={() => {
              const direccion = "/Sign_up";
              Redireccionar(direccion);
            }}
            variant="outlined"
            sx={{}}
          >
            Crear Cuenta
          </Button>
        </article>
      </section>
    </>
  );
}
