const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function element(dataset = {}) {
  return {
    dataset, attrs: {}, listeners: {}, textContent: "", focused: false,
    classList: { toggle(name, state) { this[name] = state; } },
    setAttribute(name, value) { this.attrs[name] = value; },
    toggleAttribute(name, state) { if (state) this.attrs[name] = ""; else delete this.attrs[name]; },
    addEventListener(name, callback) { this.listeners[name] = callback; },
    focus() { this.focused = true; },
    prepend(child) { this.image = child; },
  };
}

function makeBook() {
  const book = element();
  const front = element();
  const back = element();
  const controls = [element({ side: "front" }), element({ side: "back" })];
  const sold = element();
  const rating = element();
  const reader = element();
  const latest = element();
  const quote = element();
  const group = element();
  const nodes = {
    ".book-flip-front": front, ".book-flip-back": back,
    "[data-sold]": sold, "[data-rating]": rating, "[data-reader]": reader,
    "[data-latest]": latest, "[data-quote]": quote, ".book-flip-controls": group,
    '[data-side="front"]': controls[0], '[data-side="back"]': controls[1],
  };
  book.querySelector = (selector) => nodes[selector];
  book.querySelectorAll = (selector) => selector === "[data-side]" ? controls : [latest, quote];
  return { book, front, back, controls, sold, rating, reader, latest, quote };
}

const ids = ["ya-allah-pilihlah-mereka", "cahaya-sebatang-tongkat", "perban-cahaya", "mulut-telinga-dan-hati"];
const books = [];
const details = ids.map((id) => {
  const image = { replaceWith(book) { this.replacement = book; } };
  return { id, image, querySelector(selector) { return selector === ":scope > img" ? image : { textContent: id }; } };
});
const language = element();
language.callbacks = [];
language.addEventListener = (name, callback) => language.callbacks.push(callback);
const document = {
  documentElement: { lang: "ms" },
  addEventListener(name, callback) { if (name === "DOMContentLoaded") this.ready = callback; },
  querySelectorAll(selector) { return selector === ".details[id]" ? details : [language]; },
  createElement() { const result = makeBook(); books.push(result); return result.book; },
};
vm.runInNewContext(fs.readFileSync("js/book-flip.js", "utf8"), { document });
document.ready();

assert.equal(books.length, 4);
assert.equal(books[2].reader.textContent, "Ruyana");
assert.equal(books[2].quote.textContent, "“Tulisan Memy sebenarnya banyak menyedarkan Along.”");
for (const [index, book] of books.entries()) {
  assert.equal(details[index].image.replacement, book.book);
  assert.ok(book.sold.textContent && book.rating.textContent && book.reader.textContent);
  book.front.listeners.click();
  assert.equal(book.book.classList["is-flipped"], true);
  assert.equal(book.front.attrs["aria-hidden"], "true");
  assert.equal(book.back.attrs["aria-hidden"], "false");
  assert.equal(book.controls[1].attrs["aria-pressed"], "true");
  book.back.listeners.click({ target: { closest: () => null } });
  assert.equal(book.book.classList["is-flipped"], true);
  book.controls[0].listeners.click();
  assert.equal(book.book.classList["is-flipped"], false);
  assert.equal(book.back.attrs["aria-hidden"], "true");
  assert.equal(book.controls[0].attrs["aria-pressed"], "true");
}
// Check that a language switch updates the dashboard text and accessible label.
document.documentElement.lang = "en";
language.callbacks.forEach((callback) => callback());
for (const book of books) {
  assert.equal(book.latest.textContent, "Latest purchase: 2 hours ago");
  assert.match(book.front.attrs["aria-label"], /^Show information and reviews/);
}
console.log("Book flip data, side controls and translation passed.");
