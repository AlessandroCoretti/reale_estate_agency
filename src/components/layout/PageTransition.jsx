import { useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { usePageTransition } from '../../hooks/usePageTransition'

export default function PageTransition() {
  const location = useLocation()
  const contentRef = useRef(null)
  const fogRef = useRef(null)

  usePageTransition(fogRef, contentRef, [location.pathname])

  return (
    <>
      <div ref={contentRef} key={location.pathname}>
        <Outlet />
      </div>
      <div ref={fogRef} className="fog-layer" aria-hidden="true" />
    </>
  )
}
