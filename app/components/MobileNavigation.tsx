'use client'

import Image from 'next/image'

export default function MobileNavigation() {
  return (
    <div className="mobile-nav">
      <div className="mobile-nav__items">
        <button className="mobile-nav__item">
          <Image src="/imgs/search.svg" alt="search" width={24} height={24} className="mobile-nav__icon" />
          <span className="mobile-nav__label">Пошук</span>
        </button>
        <button className="mobile-nav__item">
          <Image src="/imgs/heart.svg" alt="draft" width={24} height={24} className="mobile-nav__icon" />
          <span className="mobile-nav__label">Чорновик</span>
        </button>
        <button className="mobile-nav__item">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mobile-nav__icon">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="mobile-nav__label">Чат</span>
        </button>
        <button className="mobile-nav__item">
          <Image src="/imgs/heart.svg" alt="draft" width={24} height={24} className="mobile-nav__icon" />
          <span className="mobile-nav__label">Чорновик</span>
        </button>
      </div>
      <button className="mobile-nav__next">
        Далі &gt;
      </button>
    </div>
  )
}

