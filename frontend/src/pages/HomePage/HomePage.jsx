import './HomePage.css'
import bookImage from '../../assets/stack-of-books-2.svg'

import SearchSelection from '../../components/SearchSelection/SearchSelection'
import AboutUs from '../../components/AboutUs/AboutUs'
import Header from '../../components/Header/Header'
import BookCarousel from '../../components/BookCarousel/BookCarousel'
import LibrariesMap from '../../components/LibrariesMap/LibrariesMap'
import Footer from '../../components/Footer/Footer'

import { useState, useEffect } from 'react'
import { getAllBooks } from '../../api/books'

function HomePage() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        getAllBooks(controller.signal)
            .then(data => {
                setBooks(data);
            })
            .catch(error => {
                if (error.name !== 'AbortError') {
                    setError(error.message)
                }   
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });
        return () => controller.abort();
    }, []);

    const booksChoiseOfRedaction = [...books]
        .sort((a,b) => a.id - b.id)
        .filter(book => book.isAvailable && book.availableCopies > 0)
        .slice(0,8);
    const booksNew = [...books]
        .sort((a,b) => b.id - a.id)
        .filter(book => book.isAvailable)
        .slice(0,7);

    return (
        <>
            <Header />
            <div className='home-page-content'>
                <SearchSelection bookImage={bookImage}></SearchSelection>
                <BookCarousel title='Выбор редакции' books={booksChoiseOfRedaction}/>
                <AboutUs/>
                <BookCarousel title='Новые поступления' books={booksNew}/>
                <LibrariesMap/>
            </div>
            <Footer/>
        </>
    )
}

export default HomePage