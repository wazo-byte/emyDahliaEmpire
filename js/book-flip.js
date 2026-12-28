// Sample sales, rating and purchase data must be replaced with verified figures before publication.
const bookReviewData = {
  "ya-allah-pilihlah-mereka": {
    sold: "1,240+", rating: "4.9 / 5", latest: { ms: "2 jam lalu", en: "2 hours ago" },
    quote: { ms: "Menangis baca YAPM.", en: "I cried reading YAPM." },
    reader: "Dr Vidyamala binti Mohamad",
  },
  "cahaya-sebatang-tongkat": {
    sold: "1,240+", rating: "4.9 / 5", latest: { ms: "2 jam lalu", en: "2 hours ago" },
    quote: { ms: "Saya mengulang baca Cahaya Sebatang Tongkat dengan sedikit kekuatan baharu.", en: "I reread Cahaya Sebatang Tongkat with renewed strength." },
    reader: "Cikgu Rahmin Mahasan",
  },
  "perban-cahaya": {
    sold: "1,240+", rating: "4.9 / 5", latest: { ms: "2 jam lalu", en: "2 hours ago" },
    quote: { ms: "Tulisan Memy sebenarnya banyak menyedarkan Along.", en: "Memy’s writing has made Along realise so much." },
    reader: "Ruyana",
  },
  "mulut-telinga-dan-hati": {
    sold: "1,240+", rating: "4.9 / 5", latest: { ms: "2 jam lalu", en: "2 hours ago" },
    quote: { ms: "Bila Ksuzi baca tulisan Emi, ia terasa sangat dekat dengan kehidupan orang yang pernah melaluinya.", en: "When Ksuzi reads your writing, it feels very close to the lives of people who have gone through it." },
    reader: "Suziharjuta Shaari",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".details[id]").forEach((details) => {
    const data = bookReviewData[details.id];
    const image = details.querySelector(":scope > img");
    if (!data || !image) return;

    const book = document.createElement("div");
    book.className = "book-flip";
    book.innerHTML = `
      <div class="book-flip-scene">
        <div class="book-flip-card">
          <button class="book-flip-front" type="button" aria-pressed="false">
            <span class="book-flip-badge" data-ms="Klik untuk ulasan &amp; info" data-en="Click for reviews &amp; info">Klik untuk ulasan &amp; info</span>
          </button>
          <div class="book-flip-back" aria-hidden="true" inert>
            <p class="book-flip-eyebrow" data-ms="Suara pembaca" data-en="Reader voices">Suara pembaca</p>
            <p class="book-flip-sample" data-dashboard-label data-ms="Contoh paparan · data belum disahkan" data-en="Example display · unverified data">Contoh paparan · data belum disahkan</p>
            <div class="book-flip-kpis">
              <div class="book-flip-kpi"><strong data-sold></strong><span data-ms="naskhah terjual" data-en="copies sold">naskhah terjual</span></div>
              <div class="book-flip-kpi"><strong data-rating></strong><span data-ms="penilaian purata" data-en="average rating">penilaian purata</span></div>
            </div>
            <p class="book-flip-purchase"><span aria-hidden="true"></span><span data-latest></span></p>
            <div class="book-flip-review" tabindex="0">
              <p class="book-flip-review-label" data-ms="Ulasan pembaca" data-en="Reader review">Ulasan pembaca</p>
              <p class="book-flip-stars"><span aria-hidden="true">★★★★★</span> <span data-ms="Contoh bintang" data-en="Sample stars">Contoh bintang</span></p>
              <blockquote data-quote></blockquote>
              <cite data-reader></cite>
            </div>
            <div class="book-flip-footer">
              <a href="../about/kisah-saya.html#suara-pembaca" data-ms="Baca semua ulasan →" data-en="Read all reviews →">Baca semua ulasan →</a>
              <button class="book-flip-return" type="button" data-ms="Klik untuk kembali" data-en="Click to return">Klik untuk kembali</button>
            </div>
          </div>
        </div>
      </div>
      <div class="book-flip-controls" role="group">
        <button type="button" data-side="front" aria-pressed="true" data-ms="Kulit Depan" data-en="Front Cover">Kulit Depan</button>
        <button type="button" data-side="back" aria-pressed="false" data-ms="Info &amp; Ulasan" data-en="Info &amp; Reviews">Info &amp; Ulasan</button>
      </div>`;
    image.replaceWith(book);
    const front = book.querySelector(".book-flip-front");
    const back = book.querySelector(".book-flip-back");
    const controls = book.querySelectorAll("[data-side]");
    front.prepend(image);
    book.querySelector("[data-sold]").textContent = data.sold;
    book.querySelector("[data-rating]").textContent = data.rating;
    book.querySelector("[data-reader]").textContent = data.reader;
    const latest = book.querySelector("[data-latest]");
    latest.dataset.ms = `Belian terakhir: ${data.latest.ms}`;
    latest.dataset.en = `Latest purchase: ${data.latest.en}`;
    const quote = book.querySelector("[data-quote]");
    quote.dataset.ms = `“${data.quote.ms}”`;
    quote.dataset.en = `“${data.quote.en}”`;

    function translate() {
      const en = document.documentElement.lang === "en";
      book.querySelectorAll("[data-ms]").forEach((element) => {
        element.textContent = en ? element.dataset.en : element.dataset.ms;
      });
      front.setAttribute("aria-label", en ? `Show information and reviews for ${details.querySelector("h2").textContent}` : `Papar info dan ulasan ${details.querySelector("h2").textContent}`);
      book.querySelector(".book-flip-controls").setAttribute("aria-label", en ? "Choose book side" : "Pilih sisi buku");
    }

    function flip(showBack, moveFocus = false) {
      if (moveFocus) book.querySelector(`[data-side="${showBack ? "back" : "front"}"]`).focus();
      book.classList.toggle("is-flipped", showBack);
      front.setAttribute("aria-pressed", String(showBack));
      front.toggleAttribute("inert", showBack);
      front.setAttribute("aria-hidden", String(showBack));
      back.toggleAttribute("inert", !showBack);
      back.setAttribute("aria-hidden", String(!showBack));
      controls.forEach((control) => control.setAttribute("aria-pressed", String((control.dataset.side === "back") === showBack)));
    }

    front.addEventListener("click", () => flip(true, true));
    back.addEventListener("click", (event) => {
      if (event.target === back || event.target.closest(".book-flip-return")) flip(false, true);
    });
    controls.forEach((control) => control.addEventListener("click", () => flip(control.dataset.side === "back")));
    document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", translate));
    translate();
  });
});
