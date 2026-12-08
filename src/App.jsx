import { useState, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles, RotateCcw, ArrowDown, Volume2, VolumeX } from 'lucide-react'

const messages = [
  { kicker: 'A LITTLE REMINDER', title: 'You make ordinary moments feel magical.', body: 'It is never just the big days. It is the little laughs, the quiet comfort, and the way one person can make everywhere feel like home.' },
  { kicker: 'SOMETHING TO KEEP', title: 'If I had to choose again, I would still choose you.', body: 'In every version of this story, through every season and every new beginning, my heart would find its way back to you.' },
  { kicker: 'ONE LAST SECRET', title: 'My favourite place will always be beside you.', body: 'Here is to more slow mornings, silly memories, unexpected adventures, and a love that keeps choosing each other.' },
]
const hiddenQuotes = [
  'You are my favourite hello and my hardest goodbye.',
  'Some hearts just feel like home.',
  'I still get butterflies thinking of you.',
  'Every little moment with you becomes a memory I keep.',
  'You + me. My favourite kind of forever.',
  'Love is finding magic in the everyday.',
]
const petals = Array.from({ length: 17 }, (_, i) => i)
const hearts = Array.from({ length: 13 }, (_, i) => i)

function GiftBox({ opened, onClick }) {
  return (
    <motion.button
      className={`gift-scene ${opened ? 'is-open' : ''}`}
      onClick={onClick}
      aria-label="Open your anniversary gift"
      whileHover={{ scale: 1.035, rotate: -1 }}
      whileTap={{ scale: .96 }}
    >
      <div className="gift-aura" />
      <motion.div className="gift" animate={opened ? { y: 30, rotateX: -8, scale: .92 } : { y: [0, -9, 0] }} transition={opened ? { duration: .8 } : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}>
        <motion.div className="gift-lid" animate={opened ? { y: -95, rotateZ: -13, rotateX: 24, opacity: .0 } : { y: 0, rotateZ: 0, opacity: 1 }} transition={{ duration: .75, ease: [0.2, 0.8, 0.2, 1] }}>
          <span className="lid-ribbon" />
          <span className="bow bow-left" /><span className="bow bow-right" />
          <span className="bow-knot" />
        </motion.div>
        <div className="gift-body">
          <span className="body-ribbon" />
          <span className="gift-seal"><Heart size={17} fill="currentColor" /></span>
        </div>
        <div className="gift-shadow" />
      </motion.div>
      <span className="gift-spark spark-one">✦</span><span className="gift-spark spark-two">✧</span><span className="gift-spark spark-three">✦</span>
    </motion.button>
  )
}

function App() {
  const [stage, setStage] = useState('landing')
  const [count, setCount] = useState(3)
  const [messageIndex, setMessageIndex] = useState(0)
  const [revealed, setRevealed] = useState({})
  const [soundOn, setSoundOn] = useState(false)
  const audioRef = useRef(null)

  const toggleMusic = () => {
    if (!audioRef.current) return

    if (audioRef.current.paused) {
      audioRef.current.play()
        .then(() => setSoundOn(true))
        .catch(() => setSoundOn(false))
    } else {
      audioRef.current.pause()
      setSoundOn(false)
    }
  }

  const startSurprise = () => {
    if (stage !== 'landing') return
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => setSoundOn(true))
        .catch(() => setSoundOn(false))
    }
    setStage('countdown')
    setCount(3)
    let n = 3
    const tick = () => {
      if (n > 1) {
        n -= 1
        setCount(n)
        window.setTimeout(tick, 850)
      } else {
        window.setTimeout(() => setStage('messages'), 850)
      }
    }
    window.setTimeout(tick, 850)
  }

  const nextMessage = () => {
    if (messageIndex < messages.length - 1) setMessageIndex(v => v + 1)
    else setStage('hearts')
  }
  const replay = () => {
    setStage('landing'); setCount(3); setMessageIndex(0); setRevealed({})
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main className="site-shell">
      <audio ref={audioRef} src="/music/anniversary.mp3" loop preload="auto" />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="grain" />
      <header className="topbar">
        <a className="brand" href="#" onClick={e => { e.preventDefault(); replay() }}><span className="brand-mark">w.</span><span>WEBORA<span className="brand-dot">.</span>STUDIO<span className="brand-year">2012</span></span></a>
        <div className="top-note"><span className="live-dot" /> MADE WITH A LITTLE EXTRA LOVE</div>
        <button className="sound-toggle" onClick={toggleMusic} aria-label="Toggle background music">{soundOn ? <Volume2 size={16}/> : <VolumeX size={16}/>}<span>{soundOn ? 'SOUND ON' : 'SOUND OFF'}</span></button>
      </header>

      <div className="petal-field" aria-hidden="true">
        {petals.map(i => <span key={i} className={`petal petal-${i % 5}`} style={{ '--i': i, '--delay': `${(i % 7) * -1.8}s`, '--left': `${(i * 37) % 100}%` }} />)}
      </div>
      <div className="floating-hearts" aria-hidden="true">
        {hearts.map(i => <Heart key={i} className="float-heart" fill="currentColor" style={{ '--i': i, '--left': `${(i * 29 + 7) % 100}%`, '--delay': `${(i % 6) * -2.1}s`, '--duration': `${12 + (i % 5) * 2}s` }} />)}
      </div>

      <AnimatePresence mode="wait">
        {stage === 'landing' && (
          <motion.section key="landing" className="hero stage" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: .65 }}>
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line" /> A DIGITAL GIFT, MADE OF FEELING <span className="eyebrow-line" /></div>
              <h1>A little surprise,<br/><em>just for you.</em> <span className="title-heart">♥</span></h1>
              <p className="hero-subtitle">Still wondering what to gift your partner on your anniversary? Give them a little moment they’ll want to keep forever.</p>
              <div className="hero-cta">
                <button className="primary-button" onClick={startSurprise}>Open your gift <Heart size={16} fill="currentColor" /></button>
                <span className="tiny-note"><Sparkles size={13}/> A moment made just for love</span>
              </div>
            </div>
            <div className="gift-wrap">
              <div className="gift-caption"><span className="caption-star">✳</span> SOMETHING BEAUTIFUL AWAITS</div>
              <GiftBox opened={false} onClick={startSurprise}/>
              <div className="gift-hint"><span className="hint-dot"/> TAP THE GIFT TO UNWRAP</div>
            </div>
            <div className="hero-bottom"><span>01 — A LITTLE MAGIC</span><span>SCROLL LESS, FEEL MORE <ArrowDown size={13}/></span><span>EST. WITH LOVE</span></div>
          </motion.section>
        )}

        {stage === 'countdown' && (
          <motion.section key="countdown" className="stage countdown-stage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <span className="eyebrow">GET READY FOR A LITTLE MAGIC</span>
            <motion.div key={count} className="count-number" initial={{ scale: .3, opacity: 0, rotate: -15 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 1.6, opacity: 0 }} transition={{ duration: .65 }}>{count}</motion.div>
            <p className="count-caption">A little love is on its way…</p>
          </motion.section>
        )}

        {stage === 'messages' && (
          <motion.section key={`message-${messageIndex}`} className="stage message-stage" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: .55 }}>
            <div className="message-card">
              <div className="card-topline"><span> A NOTE FROM THE HEART </span><span>♡ &nbsp; 0{messageIndex + 1}/03</span></div>
              <div className="message-icon"><Heart fill="currentColor" size={23}/></div>
              <span className="message-kicker">{messages[messageIndex].kicker}</span>
              <h2>{messages[messageIndex].title}</h2>
              <p>{messages[messageIndex].body}</p>
              <div className="card-bottom">
                <div className="progress-dots">{messages.map((_, i) => <span key={i} className={i <= messageIndex ? 'active' : ''}/>)}</div>
                <button className="text-button" onClick={nextMessage}>{messageIndex === 2 ? 'A little more magic' : 'Read the next note'} <span>↗</span></button>
              </div>
            </div>
            <p className="under-card">SOME FEELINGS ARE TOO BEAUTIFUL TO KEEP UNSAID</p>
          </motion.section>
        )}

        {stage === 'hearts' && (
          <motion.section key="hearts" className="stage hearts-stage" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <span className="eyebrow"><span className="eyebrow-line"/> LITTLE SECRETS, JUST FOR YOU <span className="eyebrow-line"/></span>
            <h2 className="section-title">Pick a heart.<br/><em>Find a feeling.</em></h2>
            <p className="section-subtitle">Each one is hiding a little something worth remembering.</p>
            <div className="heart-grid">
              {hiddenQuotes.map((quote, i) => (
                <motion.button key={i} className={`heart-tile ${revealed[i] ? 'revealed' : ''}`} onClick={() => setRevealed(v => ({ ...v, [i]: !v[i] }))} whileHover={{ y: -6, scale: 1.04 }} whileTap={{ scale: .93 }}>
                  {revealed[i] ? <span className="quote-text">{quote}</span> : <><Heart size={27} fill="currentColor"/><span>UNLOCK A FEELING</span></>}
                </motion.button>
              ))}
            </div>
            <button className="primary-button finale-button" onClick={() => setStage('finale')}>One last thing <Sparkles size={16}/></button>
          </motion.section>
        )}

        {stage === 'finale' && (
          <motion.section key="finale" className="stage finale-stage" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: .8 }}>
            <div className="finale-ornament">✳</div>
            <span className="eyebrow">AND IF YOU REMEMBER ONE THING…</span>
            <h2>Every love story is special,<br/>but <em>ours is my favourite.</em> <span className="title-heart">♥</span></h2>
            <div className="finale-divider"><span/><Heart size={16} fill="currentColor"/><span/></div>
            <p className="forever">Forever <em>&</em> Always.</p>
            <p className="finale-small">A little digital surprise, with a whole lot of heart.</p>
            <button className="replay-button" onClick={replay}><RotateCcw size={15}/> EXPERIENCE IT AGAIN</button>
          </motion.section>
        )}
      </AnimatePresence>

      <footer className="footer"><span>© 2026 WEBORA.STUDIO.2012</span><span>CRAFTED FOR THE FEELING OF FOREVER <span className="footer-heart">♥</span></span><span>MADE WITH INTENTION</span></footer>
    </main>
  )
}

export default App
