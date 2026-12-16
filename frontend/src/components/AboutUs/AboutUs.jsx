import './AboutUs.css'
import bookImage from '../../assets/stack-of-books-1.svg'
import amorphousImage from '../../assets/amorphous-shape-3.svg'

function AboutUs() {
    return(
        <section className='about-us-selection'>
            <div className='about-us-content container'>
                <div className='text-block'>
                    <h1>О нас</h1>
                    <p className='p-bigger text-block'>Наш сервис — это единый портал, соединяющий все крупнейшие и малые библиотеки Москвы. Здесь работают лучшие библиотекари, краеведы и историки города, бережно собирающие и описывающие книжные сокровища столицы. Через наш агрегатор вы сможете быстро найти любую книгу — от редких дореволюционных изданий до новинок современной литературы.</p>
                    <p className='p-bigger text-block'>Достаточно ввести название или автора и система покажет, в каких библиотеках есть нужный экземпляр. Вы можете выбрать удобный филиал, забронировать книгу онлайн и забрать её в назначенное время.</p>
                    <p className='p-bigger text-block'>Сервис охватывает все округа Москвы, так что любимые книги всегда окажутся рядом.</p>
                </div>
                <div className='about-us-images'>
                    <img src={bookImage} className='about-us-image-books'/>
                    <img src={amorphousImage} className='about-us-image-background'/> 
                </div>
            </div>
            
        </section>
    )
}

export default AboutUs