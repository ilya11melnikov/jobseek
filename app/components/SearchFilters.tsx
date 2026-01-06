'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

interface FilterState {
  toggles: Record<string, boolean>
  arrows: Record<string, boolean>
}

export default function SearchFilters() {
  const [searchValue, setSearchValue] = useState('')
  const [filters, setFilters] = useState<FilterState>({
    toggles: {},
    arrows: {}
  })

  useEffect(() => {
    // Загружаем состояние из localStorage
    const savedFilters = localStorage.getItem('searchFilters')
    if (savedFilters) {
      try {
        const parsed = JSON.parse(savedFilters)
        // Убеждаемся, что remote установлен, если его нет
        if (!parsed.toggles.hasOwnProperty('remote')) {
          parsed.toggles.remote = true
        }
        setFilters(parsed)
      } catch (e) {
        console.error('Error loading filters from localStorage', e)
        // Устанавливаем начальное состояние по умолчанию
        setFilters({
          toggles: { remote: true },
          arrows: {}
        })
      }
    } else {
      // Начальное состояние по умолчанию (Віддалена робота активна)
      setFilters({
        toggles: { remote: true },
        arrows: {}
      })
    }

    // Загружаем значение поиска
    const savedSearch = localStorage.getItem('searchValue')
    if (savedSearch) {
      setSearchValue(savedSearch)
    }
  }, [])

  useEffect(() => {
    // Сохраняем состояние фильтров в localStorage
    localStorage.setItem('searchFilters', JSON.stringify(filters))
  }, [filters])

  useEffect(() => {
    // Сохраняем значение поиска в localStorage
    localStorage.setItem('searchValue', searchValue)
  }, [searchValue])

  const handleToggle = (key: string) => {
    setFilters(prev => ({
      ...prev,
      toggles: {
        ...prev.toggles,
        [key]: !prev.toggles[key]
      }
    }))
  }

  const handleArrowClick = (key: string) => {
    setFilters(prev => ({
      ...prev,
      arrows: {
        ...prev.arrows,
        [key]: !prev.arrows[key]
      }
    }))
  }

  const isToggleActive = (key: string) => {
    return filters.toggles[key] || false
  }
  const isArrowRotated = (key: string) => filters.arrows[key] || false

  return (
    <section className="section section--search">
      <div className="container">
        <div className="search-filters">
          <div className="search-filters__search_w">
            <div className="search-filters__input_w search-filters__input_w--desktop">
              <Image src="/imgs/search.svg" alt="search" width={20} height={20} className="search-filters__icon" />
              <input
                type="text"
                className="search-filters__input"
                placeholder="Пошук за професією, навичками"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>
            <div className="search-filters__combined_block">
              <div className="search-filters__input_w search-filters__input_w--mobile">
                <Image src="/imgs/search.svg" alt="search" width={20} height={20} className="search-filters__icon" />
                <input
                  type="text"
                  className="search-filters__input"
                  placeholder="Пошук за професією, навичками"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </div>
              <div className="search-filters__divider"></div>
              <div className="search-filters__location_w">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="search-filters__location_icon">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="search-filters__filter_text">Вся Україна</span>
              </div>
            </div>
          </div>
          <div className="search-filters__filters_w">
            <div className="search-filters__filter search-filters__filter--mobile">
              <button
                className="search-filters__filter_btn"
                onClick={() => handleArrowClick('category')}
              >
                <span className="search-filters__filter_text">Категорія</span>
                <Image
                  src="/imgs/arrow_down.svg"
                  alt="arrow"
                  width={12}
                  height={12}
                  className="search-filters__filter_arrow"
                  style={{ transform: isArrowRotated('category') ? 'rotate(0deg)' : 'rotate(180deg)' }}
                />
              </button>
            </div>
            <div className="search-filters__filter search-filters__filter--mobile">
              <button
                className="search-filters__filter_btn"
                onClick={() => handleArrowClick('salary')}
              >
                <span className="search-filters__filter_text">Заробітна плата</span>
                <Image
                  src="/imgs/arrow_down.svg"
                  alt="arrow"
                  width={12}
                  height={12}
                  className="search-filters__filter_arrow"
                  style={{ transform: isArrowRotated('salary') ? 'rotate(0deg)' : 'rotate(180deg)' }}
                />
              </button>
            </div>
            <div className="search-filters__filter search-filters__filter--desktop">
              <button
                className="search-filters__filter_btn"
                onClick={() => handleArrowClick('category')}
              >
                <span className="search-filters__filter_text">Категорія</span>
                <Image
                  src="/imgs/arrow_down.svg"
                  alt="arrow"
                  width={12}
                  height={12}
                  className="search-filters__filter_arrow"
                  style={{ transform: isArrowRotated('category') ? 'rotate(0deg)' : 'rotate(180deg)' }}
                />
              </button>
            </div>
            <div className="search-filters__filter search-filters__filter--desktop">
              <button
                className="search-filters__filter_btn"
                onClick={() => handleArrowClick('salary')}
              >
                <span className="search-filters__filter_text">Заробітна плата</span>
                <Image
                  src="/imgs/arrow_down.svg"
                  alt="arrow"
                  width={12}
                  height={12}
                  className="search-filters__filter_arrow"
                  style={{ transform: isArrowRotated('salary') ? 'rotate(0deg)' : 'rotate(180deg)' }}
                />
              </button>
            </div>
            <div className="search-filters__filter search-filters__filter--desktop">
              <button
                className={`search-filters__filter_toggle ${isToggleActive('remote') ? 'search-filters__filter_toggle--active' : ''}`}
                onClick={() => handleToggle('remote')}
              >
                <span className="search-filters__filter_text">Віддалена робота</span>
                <div className="search-filters__toggle_indicator"></div>
              </button>
            </div>
            <div className="search-filters__filter search-filters__filter--desktop">
              <button
                className={`search-filters__filter_toggle ${isToggleActive('noExperience') ? 'search-filters__filter_toggle--active' : ''}`}
                onClick={() => handleToggle('noExperience')}
              >
                <span className="search-filters__filter_text">Без досвіду</span>
                <div className="search-filters__toggle_indicator"></div>
              </button>
            </div>
            <div className="search-filters__filter search-filters__filter--desktop">
              <button
                className="search-filters__filter_btn search-filters__filter_btn--more"
                onClick={() => handleArrowClick('more')}
              >
                <span className="search-filters__filter_text">Фільтри</span>
                <Image
                  src="/imgs/arrow_down.svg"
                  alt="arrow"
                  width={12}
                  height={12}
                  className="search-filters__filter_arrow"
                  style={{ transform: isArrowRotated('more') ? 'rotate(0deg)' : 'rotate(180deg)' }}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

