import './Footer.css'

import RoundButton from '../ui/RoundButton/RoundButton'

import IconVk from '../../assets/social-vk.svg'
import IconTg from '../../assets/social-telegram.svg'
import IconYouTube from '../../assets/social-youtube.svg'
import IconOdnoklassniki from '../../assets/social-odnoklassniki.svg'
import amorphousImage1 from '../../assets/amorphous-shape-2.svg'
import amorphousImage2 from '../../assets/amorphous-shape-1.svg'

function Footer() {
    return(
        <footer className='footer'>
            <section className='footer-info'>
                <a href='' className="footer-info-title logo">лого</a>
                <div className='footer-info-social-links'>
                    <RoundButton 
                        variant='social' 
                        ariaLabel='Vk'
                        onClick={() => {}}>
                            <img src={IconVk} alt=''/>
                    </RoundButton>
                    <RoundButton 
                        variant='social' 
                        ariaLabel='Tg'
                        onClick={() => {}}>
                            <img src={IconTg} alt=''/>
                    </RoundButton>
                    <RoundButton 
                        variant='social' 
                        ariaLabel='YouTube'
                        onClick={() => {}}>
                            <img src={IconYouTube} alt=''/>
                    </RoundButton>
                    <RoundButton 
                        variant='social' 
                        ariaLabel='Odnoklassniki'
                        onClick={() => {}}>
                            <img src={IconOdnoklassniki} alt=''/>
                    </RoundButton>
                </div>
                <p className='policy'>Политика обработки персональных данных</p>
            </section>
            <div className='background-images'>
                <img src={amorphousImage1} className='background-image-1'/>
                 <img src={amorphousImage2} className='background-image-2'/>
            </div>
        </footer>
    )
}

export default Footer