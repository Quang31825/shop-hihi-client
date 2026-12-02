export default function Banner() {
  return (
    <section className="banner">
      <div className="container banner-inner">
        <div className="banner-content">
          <span className="banner-badge">MUA SẮM THẬT DỄ DÀNG</span>
          <h1 className="banner-title">
            Mua sắm thật vui cùng <span className="highlight">ShopMini</span>
          </h1>
          <p className="banner-desc">
            Thời trang, gia dụng và công nghệ yêu thích của bạn, tất cả trong một nơi.
          </p>
          <a href="#products" className="btn btn-primary">
            Khám phá sản phẩm <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
