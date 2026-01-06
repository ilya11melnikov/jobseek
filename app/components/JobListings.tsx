'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import SidebarDraft from './SidebarDraft'

interface Job {
  id: string
  title: string
  salary: string
  location: string
  company: string
  workType: string
  description: string
  date: string
  tags?: {
    type: 'hot' | 'verified'
    text: string
  }
  rating?: number
}

const jobs: Job[] = [
  {
    id: '1',
    title: 'UI/UX Дізайнер поліграфіческій',
    salary: '80 000 грн',
    location: 'Київ',
    company: 'Компанія',
    workType: 'Віддалено',
    description: 'Повна зайнятість. Досвід роботи від 2 років. Ти — стратег у світі маркетингу, якого драйвить результат у кий хоче впливати на розвиток EdTech-продуктів у всьому світі? Тоді ця можливість...',
    date: '1 день тому',
    tags: { type: 'hot', text: 'Горяча Вакансія' },
    rating: 4
  },
  {
    id: '2',
    title: 'UI/UX Дізайнер поліграфіческій',
    salary: '80 000 грн',
    location: 'Київ',
    company: 'Компанія',
    workType: 'Віддалено',
    description: 'Повна зайнятість. Досвід роботи від 2 років. Ти — стратег у світі маркетингу, якого драйвить результат у кий хоче впливати на розвиток EdTech-продуктів у всьому світі? Тоді ця можливість...',
    date: '1 день тому'
  },
  {
    id: '3',
    title: 'UI/UX Дізайнер поліграфіческій',
    salary: '80 000 грн',
    location: 'Київ',
    company: 'Компанія',
    workType: 'Віддалено',
    description: 'Повна зайнятість. Досвід роботи від 2 років. Ти — стратег у світі маркетингу, якого драйвить результат у кий хоче впливати на розвиток EdTech-продуктів у всьому світі? Тоді ця можливість...',
    date: '1 день тому',
    tags: { type: 'verified', text: 'Перевірена Компанія' }
  }
]

export default function JobListings() {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({})

  useEffect(() => {
    // Загружаем избранные вакансии из localStorage
    const savedFavorites = localStorage.getItem('jobFavorites')
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites))
      } catch (e) {
        console.error('Error loading favorites from localStorage', e)
      }
    }
  }, [])

  useEffect(() => {
    // Сохраняем избранные вакансии в localStorage
    localStorage.setItem('jobFavorites', JSON.stringify(favorites))
  }, [favorites])

  const handleApplyClick = (jobId: string) => {
    setFavorites(prev => ({
      ...prev,
      [jobId]: !prev[jobId]
    }))
  }

  return (
    <section className="section section--jobs">
      <div className="container">
        <div className="jobs__w">
          <div className="jobs__list">
            {jobs.map((job) => (
              <div key={job.id} className="job-card">
                <div className="job-card__header">
                  <div className="job-card__tags">
                    {job.tags && (
                      <div className={`job-card__tag job-card__tag--${job.tags.type}`}>
                        <Image
                          src={`/imgs/${job.tags.type === 'hot' ? 'flame' : 'check'}.svg`}
                          alt={job.tags.type}
                          width={14}
                          height={16}
                          className="job-card__tag_icon"
                        />
                        <span className="job-card__tag_text">{job.tags.text}</span>
                      </div>
                    )}
                    {job.rating && (
                      <div className="job-card__rating">
                        {Array.from({ length: job.rating }).map((_, i) => (
                          <Image
                            key={i}
                            src="/imgs/star.svg"
                            alt="star"
                            width={18}
                            height={18}
                            className="job-card__star"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="job-card__content">
                  <div className="job-card__title_w">
                    <h2 className="job-card__title">{job.title}</h2>
                    <div className="job-card__salary">{job.salary}</div>
                  </div>
                  <div className="job-card__details">
                    <span className="job-card__detail">{job.location}</span>
                    <span className="job-card__detail_separator"></span>
                    <span className="job-card__detail">{job.company}</span>
                    <span className="job-card__detail_separator"></span>
                    <span className="job-card__detail">{job.workType}</span>
                  </div>
                  <div className="job-card__description">
                    <p>{job.description}</p>
                  </div>
                  <div className="job-card__footer">
                    <div className="job-card__date">
                      <Image
                        src="/imgs/clock.svg"
                        alt="clock"
                        width={18}
                        height={18}
                        className="job-card__date_icon"
                      />
                      <span className="job-card__date_text">{job.date}</span>
                    </div>
                    <button
                      className={`job-card__apply ${favorites[job.id] ? 'job-card__apply--active' : ''}`}
                      onClick={() => handleApplyClick(job.id)}
                    >
                      <span className="job-card__apply_text">Податися</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="jobs__sidebar">
            <SidebarDraft />
          </div>
        </div>
      </div>
    </section>
  )
}

