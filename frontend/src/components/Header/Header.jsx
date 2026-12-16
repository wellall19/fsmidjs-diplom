import './Header.css'

import Button from "../ui/Button/Button"

function Header() {
    return (
        <header className="header">
            <div className='container header-content'>
                <Button variant='secondary' className='header-login-button'>Вход</Button>
                <a href='' className="header-title logo">лого</a>
                <nav className='header-nav'>
                    <a href=''>Библиотеки</a>
                    <a href=''>О нас</a>
                    <a href=''>Контакты</a>
                </nav>
            </div>
        </header>
    )
}

export default Header