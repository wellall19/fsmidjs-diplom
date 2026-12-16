import './LibrariesMap.css'

function LibrariesMap() {
    return (
        <section className='libraries-map container'>
            <h1>Библиотеки Москвы</h1>
            <div className='libraries-map-frame'>
                <iframe 
                    title='Библиотеки Москвы'
                    src='https://yandex.ru/map-widget/v1/?ll=37.620070%2C55.753630&mode=search&text=библиотеки&z=12'
                    loading='lazy'
                    allowFullScreen
                />
            </div>
        </section>
    )
}

export default LibrariesMap