import MenuButton from './MenuButton'
import './App.css'

function App() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
    }}>
      <h1 style={{
        fontSize: '3rem',
        marginBottom: '0.5rem',
        background: 'linear-gradient(to right, #646cff, #9089fc)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textShadow: '0 0 30px rgba(100, 108, 255, 0.3)'
      }}>
        My Apps
      </h1>

      <p style={{
        fontSize: '1.1rem',
        color: 'rgba(255, 255, 255, 0.6)',
        marginBottom: '3rem',
        maxWidth: '500px'
      }}>
        Select an application to launch
      </p>

      <div style={{ width: '100%', maxWidth: '500px' }}>
        <MenuButton href="https://heekeunlee.github.io/won_dollar_peso/" icon="💰">
          원-페소-달러 짐작하기
        </MenuButton>

        <MenuButton href="https://heekeunlee.github.io/translator_001/" icon="🌐">
          번역기
        </MenuButton>
      </div>

      <footer style={{
        marginTop: '4rem',
        fontSize: '0.9rem',
        color: 'rgba(255, 255, 255, 0.4)'
      }}>
        © 2026 Heekeun Lee. All rights reserved.
      </footer>
    </div>
  )
}

export default App
