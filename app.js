let firstName = prompt ("İsminizi giriniz...");
let readBook = Number (prompt("Okunacak kitap sayısı"));
let bookPage = Number (prompt("Her kitap ortalama kaç sayfa"));
let readPage = Number (prompt("Günde kaç sayfa okuyabilirsin"));
let lastBook = prompt ("Son Okuduğunuz Kitap hangisi?");
let totalDay = (readBook*bookPage)/readPage;
let oneBook = totalDay/readBook;


alert(`Merhaba ${firstName}! 
        - Toplamda ${readBook} kitap okuyacaksın ve ortalama her kitap ${bookPage} sayfa.
        - Günde ${readPage} sayfa okuduğuna göre tüm kütüphaneyi bitirmen ${totalDay} güne denk geliyor.
        - Her bir kitabı yaklaşık ${oneBook} günde bitirebilirsin.
        - Son okuduğun kitap: ${lastBook}`);

console.log("İsim: " + firstName, (typeof firstName));
console.log("Okunacak kitap sayısı:" + " " + readBook, (typeof readBook));
console.log("Her kitap ortalama:" + " " + bookPage + " sayfa", (typeof bookPage));
console.log("Günde:" + " " + readPage + " okuyabiliyorsun.", (typeof readPage));
console.log("Son okuduğun kitap:" + " " + lastBook, (typeof lastBook));
console.log("Tüm kütüphaneyi" + " "  + totalDay + " günde bitirebilirsin.", (typeof totalDay));
console.log("Her bir kitabı yaklaşık" + " " + oneBook +  " " + "günde bitirebilirsin", (typeof oneBook));


