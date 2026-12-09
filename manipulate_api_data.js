const API_URL = 'https://raw.githubusercontent.com/matthew-dean-brown/lifechoices_api/main/index.json';

async function manipulateLibraryData() {
try {
const response = await fetch(API_URL);
const data = await response.json();

const books = data.books;
const authors = data.authors;
const loans = data.loans;
// TODO: Fetch all books and use filter() to keep only the Fantasy books
const fantasyBooks = books.filter((book) => book.genre === "Fantasy");
console.log("1. Fantasy Books:", fantasyBooks);
// TODO: Use sort() to order the books by rating, highest first
const sortedByRating = [...books].sort((a, b) => b.rating - a.rating);
console.log("2. Books Sorted by Rating:", sortedByRating);
// TODO: Use find() to get the first book published before 1950
const bookBefore1950 = books.find((book) => book.year < 1950);
console.log("3. First Book Published Before 1950:", bookBefore1950);
// TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
const totalPages = books.reduce((sum, book) => sum + book.pages, 0);
const averagePages = (totalPages / books.length).toFixed(1);
console.log("4. Average Pages:", averagePages);
// TODO: Fetch the authors and add an authorName property to each book using its authorId
const booksWithAuthorName = books.map((book) => {
const author = authors.find((a) => a.id === book.authorId);
return { ...book, authorName: author ? author.name : "Unknown" };
});
console.log("5. Books with authorName:", booksWithAuthorName);
// TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titlesthey wrote
const author6 = authors.find((a) => a.id === 6);
console.log("6. Author 6:", author6);
const titlesByAuthor6 = books.filter((b) => b.authorId === 6).map((b) => b.title);
console.log("Titles by Author 6:", titlesByAuthor6);
// TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
const member1Loans = loans.filter((loan) => loan.memberId === 1);
console.log("7. Loans for Member 1:", member1Loans);
console.log(`Member 1 has borrowed ${member1Loans.length} book(s).`);

} catch (error) {
console.log("Error fetching or manipulating data:", error);
}
}

manipulateLibraryData();