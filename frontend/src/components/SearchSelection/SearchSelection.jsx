import './SearchSelection.css'
import SearchForm from '../SearchForm/SearchForm'

function SearchSelection({bookImage}) {
    return(
        <div className="search-selection container">
            <SearchForm />
            <img src={bookImage} alt='stack-of-books'></img>
        </div>
    )
}

export default SearchSelection