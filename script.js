//DOM Manipulation

//ambil elemen dari HTML
const quoteTextElement = document.querySelector('#quote-text');
const quoteAuthorElement = document.querySelector('#quote-author');
const newQuoteButton = document.querySelector('#new-quote-btn');

//URL API
// BARU
const apiUrl = 'https://dummyjson.com/quotes/random';

//ASYNC JS dan ES6+
async function getNewQuote() {
    //tampil status loading(DOM Manipulation)
    quoteTextElement.textContent = 'Loading';
    quoteAuthorElement.textContent = '';

    try {
        //minta data
        const response = await fetch(apiUrl);

        if(!response.ok){
            throw new Error('Network response was not ok');
        }

        //ubah response jadi json
        const data = await response.json();

        //guna data
        const {quote, author} = data;
        
        quoteTextElement.textContent = quote;

        //ES6+
        quoteAuthorElement.textContent = `— ${author}`
    } catch (error) {
        console.error('Error fetching quote:', error);
        quoteTextElement = 'oops, failed to fetchh quote';
        quoteAuthorElement.textContent = '';
    }

}

newQuoteButton.addEventListener('click', getNewQuote);

getNewQuote();
