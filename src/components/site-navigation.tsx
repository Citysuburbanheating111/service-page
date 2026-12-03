'use client'

import {useEffect, useRef, useState} from 'react'
import {brandsMenu, liveMenu, servicesMenu} from '@/lib/site-navigation'

/** One crawlable menu shared by desktop and mobile, with no duplicate link tree. */
export function SiteNavigation() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string[]>([])
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function outside(event: MouseEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('click', outside)
    return () => document.removeEventListener('click', outside)
  }, [open])

  function submenuToggle(label: string, controls: string) {
    const isExpanded = expanded.includes(label)
    return <button className="site-submenu-toggle" type="button" aria-label={`${label} services`}
      aria-expanded={isExpanded} aria-controls={controls} onClick={() => setExpanded(previous =>
        isExpanded ? previous.filter(item => item !== label) : [...previous, label])}>
      <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
    </button>
  }

  return <div className="site-navigation" ref={root} onKeyDown={event => {
    if (event.key === 'Escape') {setOpen(false); toggle.current?.focus()}
  }}>
    <button className="site-menu-toggle" type="button" ref={toggle}
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={open} aria-controls="site-primary-navigation" onClick={() => setOpen(!open)}>
      <span /><span /><span />
    </button>
    <nav id="site-primary-navigation" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
      <ul className="site-menu">
        {liveMenu.map((group, index) => {
          const isExpanded = expanded.includes(group.label)
          const submenuId = `site-service-submenu-${index}`
          return <li className={`site-menu-item has-sub${isExpanded ? ' is-expanded' : ''}`} key={group.label}>
            <a href={group.href} aria-haspopup="true" onClick={() => setOpen(false)}>{group.label}</a>
            {submenuToggle(group.label, submenuId)}
            <ul className="site-submenu" id={submenuId}>
              {group.items.map(item => <li key={item.label}><a href={item.href} onClick={() => setOpen(false)}>{item.label}</a></li>)}
            </ul>
          </li>
        })}
        <li className={`site-menu-item has-sub site-menu-brands${expanded.includes(brandsMenu.label) ? ' is-expanded' : ''}`}>
          <a href={brandsMenu.href} aria-haspopup="true" onClick={() => setOpen(false)}>{brandsMenu.label}</a>
          {submenuToggle(brandsMenu.label, 'site-brands-submenu')}
          <ul className="site-submenu site-submenu-brands" id="site-brands-submenu">
            <li className="site-submenu-heading"><span>By equipment</span></li>
            {brandsMenu.kinds.map(item => <li key={item.label}><a href={item.href} onClick={() => setOpen(false)}>{item.label}</a></li>)}
            <li className="site-submenu-heading is-second-column"><span>Brands we service</span></li>
            <li className="site-brand-logos is-second-column">
              {brandsMenu.brands.map(b => <a key={b.name} className={`site-brand-tile${b.dark ? ' is-dark' : ''}`} href={b.href} aria-label={b.name} onClick={() => setOpen(false)}>
                {/* eslint-disable-next-line @next/next/no-img-element -- small local logos, sized here */}
                <img src={b.logo} alt={`${b.name} logo`} width={b.width} decoding="async" style={{width: b.width}} />
              </a>)}
            </li>
            <li className="site-submenu-all is-second-column"><a href={brandsMenu.all.href} onClick={() => setOpen(false)}>{brandsMenu.all.label}</a></li>
          </ul>
        </li>
        <li className={`site-menu-item has-sub${expanded.includes(servicesMenu.label) ? ' is-expanded' : ''}`}>
          <a href={servicesMenu.href} aria-haspopup="true" onClick={() => setOpen(false)}>{servicesMenu.label}</a>
          {submenuToggle(servicesMenu.label, 'site-services-submenu')}
          <ul className="site-submenu site-submenu-services" id="site-services-submenu">
            {servicesMenu.columns.flatMap((column, index) => {
              const col = index ? ' is-second-column' : ''
              return [
                <li className={`site-submenu-heading${col}`} key={column.heading}><span>{column.heading}</span></li>,
                ...[...column.items, column.all].map(item => <li className={`${item === column.all ? 'site-submenu-all' : ''}${col}`.trim() || undefined} key={item.label}>
                  <a href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
                </li>),
              ]
            })}
          </ul>
        </li>
      </ul>
    </nav>
  </div>
}
