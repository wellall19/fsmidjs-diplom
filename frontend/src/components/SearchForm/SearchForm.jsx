import './SearchForm.css'

import Button from '../ui/Button/Button'
import InputField from '../ui/InputField/InputField';

function SearchForm() {
    return (
        <form className='search-form' method='post'>
            <InputField 
                className=''
                label='Название'
                id='book-title'
                name='book-title'
                placeholder='Например, Евгений Онегин'
            />
            <InputField 
                className=''
                label='Автор'
                id='book-author'
                name='book-author'
                placeholder='Например, Пушкин А.С.'
            />
            <div className='date-picker'>
                <InputField 
                    className=''
                    type='date'
                    label='Выдача книги'
                    id='book-issuing'
                    name='book-issuing'
                    placeholder='Выберите дату'
                />
                <InputField 
                    className=''
                    type='date'
                    label='Возврат книги'
                    id='book-return'
                    name='book-return'
                    placeholder='Выберите дату'
                />
            </div>
            <Button type='button' className='button-medium search-form-button'>Найти книгу</Button>
        </form>
    )
}

export default SearchForm