'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function HeaderJob() {
  const [isNavOpen, setIsNavOpen] = useState(false)

  return (
    <header className="job-header">
      <div className="container">
        <div className="header__w">
          <div className="header__logo_nav_wrap">
            <div className="logo">
              <a href="#" className="logo__link">joob<span>seek.me</span></a>
            </div>
            <nav className={`header__nav ${isNavOpen ? 'active' : ''}`}>
              <ul className="header__nav_list">
                <li className="header__nav_item">
                  <a href="#" className="header__nav_link header__nav_link--active">Шукати роботу</a>
                </li>
                <li className="header__nav_item">
                  <a href="#" className="header__nav_link">Чат</a>
                </li>
                <li className="header__nav_item">
                  <a href="#" className="header__nav_link">Розмістити резюме</a>
                </li>
              </ul>
              <button className="header__nav_close" onClick={() => setIsNavOpen(false)}>
                <Image src="/imgs/close.svg" alt="close" width={24} height={24} className="header__nav_close_icon" />
              </button>
            </nav>
          </div>
          <div className="header__user">
            <button className="header__user_btn">Я</button>
          </div>
        </div>
      </div>
    </header>
  )
}

