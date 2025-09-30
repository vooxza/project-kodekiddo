function getRandomColor() {
  const colors = ["#2a2a2a", "#1e293b", "#2d2d44", "#22303c", "#3a3a3a", "#202020"];
  return colors[Math.floor(Math.random() * colors.length)];
}

function formatUrl(url) {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return "https://" + url;
  }
  return url;
}

function saveBookmark() {
  const title = document.getElementById("title").value;
  const link = document.getElementById("link").value;
  const note = document.getElementById("note").value;
  const date = new Date().toLocaleString();

  if (!title || !link) {
    alert("Judul dan link harus diisi!");
    return;
  }

  const formattedLink = formatUrl(link);

  const bookmark = { title, link: formattedLink, note, date, color: getRandomColor() };

  let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  document.getElementById("title").value = "";
  document.getElementById("link").value = "";
  document.getElementById("note").value = "";

  renderBookmarks();
}

function renderBookmarks() {
  const cardList = document.getElementById("cardList");
  cardList.innerHTML = "";

  let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  bookmarks.forEach((b, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.style.background = b.color;
    card.innerHTML = 
    `<h3>${b.title}</h3> <a href="${b.link}" target="_blank">Kunjungi</a> 
      <div class="note">${b.note}</div>
      <div class="date">${b.date}</div>
      <button class="delete-btn" onclick="deleteBookmark(${index})">Hapus</button`;
    cardList.appendChild(card);
  });
}

function deleteBookmark(index) {
  let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  if (confirm("Yakin ingin menghapus bookmark ini?")) {
    bookmarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    renderBookmarks();
  }
}

window.onload = () => {
  renderBookmarks();
};
