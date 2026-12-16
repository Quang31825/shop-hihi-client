export default function Banner() {
  return (
    <section className="hero-banner" data-enter>
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="hero-eyebrow">Shop Hihi · Cửa hàng trực tuyến</span>
          <h1 className="hero-title">
            Thời trang, gia dụng
            <br />
            <span>và đồ điện tử</span>
          </h1>
          <p className="hero-description">
            Khám phá những sản phẩm chất lượng cho nhu cầu hằng ngày.
          </p>
          <div className="hero-actions">
            <a href="#products" className="hero-cta">
              Xem sản phẩm <span aria-hidden="true">↗</span>
            </a>
            <a href="#categories" className="hero-secondary">
              Xem danh mục
            </a>
          </div>
        </div>

        <div className="hero-art">
          <img
            src="/products/balo-photo.jpg"
            alt="Balo laptop màu đen"
            data-source="photo"
            data-subject="Balo laptop"
          />
        </div>
      </div>
    </section>
  );
}
