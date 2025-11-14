// スクロールしたら要素をふわっと表示
document.addEventListener("scroll", () => {
  const elements = document.querySelectorAll(".fadein");
  const windowHeight = window.innerHeight;

  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if (position < windowHeight - 100) {
      el.classList.add("show");
    }
  });
});