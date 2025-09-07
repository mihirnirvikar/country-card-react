import React from 'react'
import '../style.css'

export default function header() {
  return (
    <header>
        <h2 class="title">Where in the World?</h2>
        <div class="mode">
          <i class="fa-regular fa-moon"></i> &nbsp;
          <span> Dark Mode</span>
        </div>
      </header>
  )
}
