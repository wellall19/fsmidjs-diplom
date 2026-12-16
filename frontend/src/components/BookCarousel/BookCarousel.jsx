import './BookCarousel.css'

import CardOfBook from '../CardOfBook/CardOfBook'
import RoundButton from '../ui/RoundButton/RoundButton'

import { useRef, useState, useEffect, useCallback } from 'react'

import {ArrowBigLeft} from 'lucide-react'
import {ArrowBigRight} from 'lucide-react'

function BookCarousel({title, books}) {
    const trackRef = useRef(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(true);

    const updateButtons = useCallback(() => {
        const el = trackRef.current;
        if (!el) return;
        const maxScroll = el.scrollWidth - el.clientWidth;
        setCanPrev(el.scrollLeft > 1);
        setCanNext(el.scrollLeft < maxScroll - 1);
    }, []);

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;

        updateButtons();
        el.addEventListener('scroll', updateButtons, {passive: true});

        const ro = new ResizeObserver(updateButtons);
        ro.observe(el);

        return () => {
            el.removeEventListener('scroll', updateButtons);
            ro.disconnect();
        };
    }, [updateButtons, books.length]);

    const scrollByPage = (dir) => {
        const el = trackRef.current;
        if (!el) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.scrollBy({
            left: dir * el.clientWidth * 0.9,
            behavior: reduce ? "auto" : "smooth",
        });
    };

    
    return(
        <section className='book-carousel container'>
            <h1>{title}</h1>
            <ul className='book-carousel-track' ref={trackRef}>
                {books.map( book => (
                    <li className='card' key={book.id}>
                        <CardOfBook book={book}/>
                    </li>
                ))}
            </ul>
            <div className='book-carousel-control'>
                <RoundButton 
                    variant='slider' 
                    ariaLabel='Назад' 
                    disabled={!canPrev} 
                    onClick={() =>scrollByPage(-1)}>
                    <ArrowBigLeft />
                </RoundButton>

                <RoundButton 
                    variant='slider' 
                    ariaLabel='Вперед' 
                    disabled={!canNext} 
                    onClick={() => scrollByPage(1)}>
                    <ArrowBigRight />
                </RoundButton>
            </div>
        </section>
    )
}

export default BookCarousel