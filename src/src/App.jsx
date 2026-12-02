import React, { useState } from 'react'

const tasks = [
  'Tazama video ya kwanza',
  'Tazama video ya pili',
  'Tazama video ya tatu',
  'Tazama video ya nne',
  'Tazama video ya tano'
]

export default function App() {
  const [tab, setTab] = useState('home')
  const [points, setPoints] = useState(0)
  const [completed, setCompleted] = useState([])
  const [answer, setAnswer] = useState('')

  function completeTask(index) {
    if (completed.includes(index)) return
    setCompleted([...completed, index])
    setPoints(points + 100)
  }

  return (
    <div className="app">
      <header>
        <h1>IDD <span>PESA</span></h1>
        <p>Karibu kwenye IDD PESA</p>
      </header>

      <main>
        {tab === 'home' && (
          <>
            <section className="balance">
              <p>Jumla ya pointi zako za majaribio</p>
              <h2>{points} POINTS</h2>
              <small>Hizi si pesa halisi.</small>
            </section>

            <h2>Dashboard</h2>
            <div className="cards">
              <div className="card">
                <h3>{completed.length}/5</h3>
                <p>Tasks zilizokamilika</p>
              </div>
              <div className="card">
                <h3>{points}</h3>
                <p>Pointi za majaribio</p>
              </div>
            </div>
          </>
        )}

        {tab === 'tasks' && (
          <>
            <h2>Video Tasks</h2>
            <p>Kamilisha kazi za majaribio.</p>
            {tasks.map((task, index) => (
              <div className="task" key={index}>
                <div>
                  <strong>{task}</strong>
                  <p>Pointi 100 za majaribio</p>
                </div>
                <button
                  onClick={() => completeTask(index)}
                  disabled={completed.includes(index)}
                >
                  {completed.includes(index) ? 'Imekamilika' : 'Kamilisha'}
                </button>
              </div>
            ))}
          </>
        )}

        {tab === 'quiz' && (
          <>
            <h2>Maswali ya Quiz</h2>
            <p>Mji mkuu wa Tanzania ni upi?</p>
            {['Dodoma', 'Arusha', 'Mwanza'].map(option => (
              <button
                className="option"
                key={option}
                onClick={() => setAnswer(option)}
              >
                {option}
              </button>
            ))}
            {answer && (
              <p>
                {answer === 'Dodoma'
                  ? 'Hongera! Jibu sahihi.'
                  : 'Jaribu tena.'}
              </p>
            )}
          </>
        )}

        {tab === 'wallet' && (
          <>
            <h2>Wallet</h2>
            <section className="balance">
              <p>Pointi za majaribio</p>
              <h2>{points}</h2>
            </section>
            <p>Utoaji wa pesa halisi haujawezeshwa.</p>
          </>
        )}

        {tab === 'account' && (
          <>
            <h2>Akaunti</h2>
            <p>Karibu kwenye IDD PESA.</p>
            <p>Toleo: Demo 1.0</p>
          </>
        )}
      </main>

      <nav>
        {[
          ['home', 'Nyumbani'],
          ['tasks', 'Tasks'],
          ['quiz', 'Quiz'],
          ['wallet', 'Wallet'],
          ['account', 'Akaunti']
        ].map(([value, label]) => (
          <button
            key={value}
            className={tab === value ? 'active' : ''}
            onClick={() => setTab(value)}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  )
}
