const Book = require('../book');
const BookManager = require('../bookManager');

describe('BookManager', () => {
  let bookManager;

  beforeEach(() => {
    bookManager = new BookManager();
  });

  test('Test menambahkan buku', () => {
    const book = new Book("Test Book", "Test Author", 2023);
    bookManager.addBook(book);

    expect(bookManager.getBookCount()).toBe(1);
  });

  test('Test menghapus buku yang ada', () => {
    const book = new Book("To Remove", "Author", 2023);
    bookManager.addBook(book);

    const removed = bookManager.removeBook("To Remove");
    expect(removed).toBe(true);
    expect(bookManager.getBookCount()).toBe(0);
  });

  // Lengkapi Unit Test dibawah untuk buku yang memang tidak terdapat pada list
  test('Test menghapus buku yang tidak ada', () => {
    const removed = bookManager.removeBook("Not Exist");
    expect(removed).toBe(false);
    expect(bookManager.getBookCount()).toBe(0);
  });

  // Lengkapi Unit Test dibawah untuk mencari buku berdasarkan penulis
  test('Test mencari buku berdasarkan author', () => {
    const b1 = new Book("Book A", "Author X", 2020);
    const b2 = new Book("Book B", "Author Y", 2021);
    const b3 = new Book("Book C", "Author X", 2022);

    bookManager.addBook(b1);
    bookManager.addBook(b2);
    bookManager.addBook(b3);

    const found = bookManager.findBooksByAuthor("Author X");
    expect(found.length).toBe(2);
    expect(found.map(b => b.title)).toContain("Book A");
    expect(found.map(b => b.title)).toContain("Book C");
  });

  // Lengkapi Unit Test dibawah untuk seluruh buku yang ada di dalam list
  test('Test mendapatkan semua buku', () => {
    const b1 = new Book("Book 1", "Author A", 2000);
    const b2 = new Book("Book 2", "Author B", 2001);

    bookManager.addBook(b1);
    bookManager.addBook(b2);

    const allBooks = bookManager.getAllBooks();
    expect(allBooks.length).toBe(2);
    expect(allBooks).toEqual(expect.arrayContaining([b1, b2]));
  });
});
