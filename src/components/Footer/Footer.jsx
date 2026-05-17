import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Contacto</h3>
          <p>
            <strong>Jose Gabriel Correa</strong>
          </p>
          <p>
            <a href="mailto:josegabrielcorrea@outlook.com">
              josegabrielcorrea@outlook.com
            </a>
          </p>
          <p>Universidad Pedagogica y Tecnologica de Colombia</p>
          <p>Semillero de investigacion GALASH</p>
        </div>

        <div className="footer-section footer-section-wide">
          <h3>Base tecnologica del proyecto</h3>
          <p>
            Esta interfaz sigue apoyandose en los mismos servicios para
            generacion y restauracion, pero con una presentacion visual renovada.
          </p>
          <ul>
            <li>
              <a
                href="https://github.com/dvschultz/stylegan2-ada-pytorch"
                target="_blank"
                rel="noopener noreferrer"
              >
                StyleGAN2-ADA-PyTorch
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Sanster/IOPaint"
                target="_blank"
                rel="noopener noreferrer"
              >
                IOPaint
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Proyecto de investigacion - Universidad
        Pedagogica y Tecnologica de Colombia
      </div>
    </footer>
  );
}
