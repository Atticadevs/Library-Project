const books = JSON.parse(localStorage.getItem("booksLibrary")) || [];
class Book {
  constructor(author, title, pages,isRead = false) {
    this.id = crypto.randomUUID();
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.isread=this.isread;
  }
}

function addBookToLibrary(newBook) {
  books.push(newBook);
  saveTolocal(books);
}

const addbtn = document.getElementById("add-book-btn");
const dialogue = document.querySelector(".dialogue-container");
const confirmbtn = document.querySelector(".confirm-btn");
const bookContainer = document.querySelector(".books-container");
displayBook();

addbtn.addEventListener("click", (event) => {
  event.preventDefault();
  dialogue.showModal();
});

confirmbtn.addEventListener("click", () => {
  const userAuthor = document.querySelector(".author-name").value;
  const userBookTitle = document.querySelector(".book-title").value;
  const userBookPages = document.querySelector(".book-pages").value;
  if (!userAuthor || !userBookTitle || !userBookPages) {
    let id = setInterval(() => {
      document.querySelector(".empty-input").style.display = "block";
    }, 0);
    setTimeout(() => {
      clearInterval(id);
      document.querySelector(".empty-input").style.display = "none";
    }, 2000);
    return;
  } else {
    const newBook = new Book(userAuthor, userBookTitle, userBookPages);
    addBookToLibrary(newBook);
    displayBook();

    dialogue.close();
    document.querySelector(".author-name").value = "";
    document.querySelector(".book-title").value = "";
    document.querySelector(".book-pages").value = "";
  }
});

bookContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-book")) {
    const bookId = event.target.dataset.id;
    const bookIndex = books.findIndex((book) => book.id === bookId);
    if (bookIndex !== -1) {
      books.splice(bookIndex, 1);

      displayBook();
      saveTolocal(books);
    }
  }
  if (event.target.classList.contains("checkbox-read")) {
    const bookId = event.target.dataset.id;
    const targetBook = books.find((book) => book.id === bookId);
    
    if (targetBook) {
      targetBook.isRead = event.target.checked; 
      saveTolocal(books);
      displayBook(); 
    }
  }
});

function displayBook() {
  let html = "";
  books.map((book) => {
    html += `<div class="book-card">
        <span>Title</span>
        <p>${book.title}</p>
        <span>author</span>
        <p>${book.author}</p>
        <span>pages</span>
        <p>${book.pages}</p>
        <label>
          <input 
            class="checkbox-read" 
            data-id="${book.id}" 
            type="checkbox"
            ${book.isRead ? "checked" : ""} 
          >
          <p>${book.isRead ? "I have read it" : "I have not read it yet"}</p>
        </label>
        <button data-id="${book.id}" class="remove-book">remove</button>
      </div>
    `;
  });
  bookContainer.innerHTML = html;
}

function saveTolocal(booksLibrary) {
  localStorage.setItem("booksLibrary", JSON.stringify(booksLibrary));
}
