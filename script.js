const header = document.querySelector(".site-header");
const fallbackImages = document.querySelectorAll("img");

const updateHeader = () => {
  if (window.scrollY > 24) {
    header.style.background = "rgba(23, 19, 18, .9)";
    header.style.backdropFilter = "blur(18px)";
    return;
  }

  header.style.background = "linear-gradient(180deg, rgba(23, 19, 18, .72), rgba(23, 19, 18, 0))";
  header.style.backdropFilter = "none";
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

fallbackImages.forEach((image) => {
  image.addEventListener("error", () => {
    const label = image.alt || "ПГТАТ Никола Вапцаров";
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
        <defs>
          <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="#183c36"/>
            <stop offset=".55" stop-color="#6f1d36"/>
            <stop offset="1" stop-color="#b98b3b"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#bg)"/>
        <circle cx="920" cy="180" r="220" fill="rgba(255,250,240,.13)"/>
        <rect x="90" y="580" width="1020" height="2" fill="rgba(255,250,240,.42)"/>
        <text x="90" y="650" fill="#fffaf0" font-family="Georgia, serif" font-size="54">ПГТАТ „Никола Вапцаров“</text>
        <text x="90" y="710" fill="#f4d08a" font-family="Arial, sans-serif" font-size="28">${label.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}</text>
      </svg>`;

    image.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }, { once: true });
});
