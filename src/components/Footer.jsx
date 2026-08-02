export default function Footer() {
  return (
    <footer>
      <div className="hairline" />
      <div className="wrap footer-inner" style={{ marginTop: '36px' }}>
        <div className="brand">
          <div className="brand-mark"><span /></div>
          <div className="brand-name" style={{ fontSize: '18px' }}>Safana Umer</div>
        </div>

        <div className="footer-links">
          <a href="#story">Story</a>
          <a href="#services">Services</a>
          <a href="#atelier">Atelier</a>
          <a href="#book">Book</a>
        </div>

        <div className="footer-copy">
          &copy; {new Date().getFullYear()} Safana Umer Bridal Atelier. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
