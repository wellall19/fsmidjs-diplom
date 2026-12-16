import './CardOfBook.css'
import defaultBookCover from '../../assets/coverImages.jpg';
import Button from '../ui/Button/Button'

function CardOfBook({ book }) {
    const coverUrl = book.coverImage ? new URL(book.coverImage, import.meta.env.VITE_API_URL).href : defaultBookCover;
    return(
        <div className='card-of-book'>
            <div className='content-of-card'>
                <img 
                    src={coverUrl} 
                    alt={book.title} 
                    className='book-cover-image'
                    onError={(event) => {
                        const fallbackUrl = new URL(defaultBookCover, window.location.href).href;
                        
                        if (event.currentTarget.src !== fallbackUrl) {
                            event.currentTarget.src = fallbackUrl;
                        }
                    }}
                />
                <div className='book-card-info'>
                    <h3>{book.title}</h3>
                    <p>
                        <span className='book-card-label'>Автор: </span>
                        {book.author}
                    </p>
                    <p>
                        <span className='book-card-label'>Год: </span>
                        {book.year ?? 'Не указан'}
                    </p>
                    <p className='book-card-descriprion'>
                        <span className='book-card-label book-card-label-block'>Описание:</span>
                        {book.description ?? '   '}
                    </p>
                    <p>
                        <span className='book-card-label book-card-label-block'>Библиотека:</span>
                        {book.library?.name?? 'Не указана'}
                    </p>
                </div>
            </div>
            <Button disabled={!(book.isAvailable && book.availableCopies > 0)} >Забронировать</Button>
        </div>
    )
}

export default CardOfBook