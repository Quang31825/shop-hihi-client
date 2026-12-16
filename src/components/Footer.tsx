const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="about" className="footer">
      <div className="container footer-inner">
        <p>Shop Hihi</p>
        <p>© {CURRENT_YEAR} · Thời trang, gia dụng và đồ điện tử</p>
        <p className="footer-credit">
          Ảnh:{" "}
          <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">
            Unsplash
          </a>
          {" · "}
          <a href="https://www.pexels.com/license/" target="_blank" rel="noreferrer">
            Pexels
          </a>
        </p>
      </div>
    </footer>
  );
}
