'use client'

import { useEffect, useState } from 'react'
import { introduction, profile } from '@/components/profile'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import About from '@/components/About'
import Gaming from '@/components/Gaming'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const [fr, setFr] = useState(false)

  useEffect(() => {
    try {
      setFr(localStorage.getItem('language') === 'fr')
    } catch { /* Storage can be disabled. */ }
  }, [])

  useEffect(() => {
    document.documentElement.lang = fr ? 'fr' : 'en'
    document.title = profile.name + ' | ' + introduction(fr).title
  }, [fr])

  function changeLanguage() {
    setFr(!fr)
    try {
      localStorage.setItem('language', fr ? 'en' : 'fr')
    } catch { /* The switch still works for this visit. */ }
  }

  return (
    <>
      <a href="#home" className="skip">{fr ? 'Aller au contenu' : 'Skip to content'}</a>
      <Navigation fr={fr} changeLanguage={changeLanguage} />
      <main>
        <Hero fr={fr} />
        <Experience fr={fr} />
        <Projects fr={fr} />
        <Skills fr={fr} />
        <About fr={fr} />
        <Gaming fr={fr} />
        <Contact fr={fr} />
      </main>
      <Footer fr={fr} />
    </>
  )
}
