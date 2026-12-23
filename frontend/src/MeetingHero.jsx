import { useRef } from 'react'
import { AudioLines, Check, FileText, Mic2, Sparkles } from 'lucide-react'

/** Lightweight, dependency-free pseudo-3D meeting intelligence artwork. */
export default function MeetingHero({ compact = false, recording = false }) {
  const sceneRef = useRef(null)

  function moveScene(event) {
    if (!sceneRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = sceneRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    sceneRef.current.style.setProperty('--scene-x', `${x * 8}deg`)
    sceneRef.current.style.setProperty('--scene-y', `${y * -8}deg`)
  }

  function resetScene() {
    sceneRef.current?.style.setProperty('--scene-x', '0deg')
    sceneRef.current?.style.setProperty('--scene-y', '0deg')
  }

  return (
    <div ref={sceneRef} className={`meeting-hero-art${compact ? ' is-compact' : ''}${recording ? ' is-recording' : ''}`} onPointerMove={moveScene} onPointerLeave={resetScene} aria-hidden="true">
      <div className="hero-art-glow" />
      <div className="hero-orbit hero-orbit-outer" /><div className="hero-orbit hero-orbit-inner" />
      <div className="hero-ring hero-ring-one" /><div className="hero-ring hero-ring-two" />
      <div className="hero-wave hero-wave-left"><AudioLines size={24} /></div>
      <div className="hero-wave hero-wave-right"><AudioLines size={22} /></div>
      <div className="hero-mic-platform"><span /></div>
      <div className="hero-microphone">
        <div className="mic-head"><i /><i /><i /><i /><i /></div>
        <div className="mic-neck" /><div className="mic-stem" /><div className="mic-base" />
      </div>
      <div className="hero-glass-panel hero-transcript-panel">
        <div className="hero-panel-top"><span className="hero-panel-icon"><FileText size={13} /></span><span>LIVE TRANSCRIPT</span><i /></div>
        <b className="hero-panel-heading">Conversation, in focus</b>
        <span className="hero-text-line long" /><span className="hero-text-line medium" /><span className="hero-text-line short" />
        <div className="hero-waveform">{Array.from({ length: 25 }, (_, index) => <i key={index} style={{ '--bar': `${18 + ((index * 31 + 17) % 44)}px` }} />)}</div>
      </div>
      <div className="hero-glass-panel hero-insight-panel">
        <div className="hero-panel-top"><span className="hero-panel-icon insight"><Sparkles size={13} /></span><span>MEETING INSIGHT</span></div>
        <b className="hero-panel-heading">Ideas to next steps</b>
        <div className="hero-insight-row"><span className="hero-insight-check"><Check size={11} /></span><span className="hero-text-line medium" /></div>
        <div className="hero-insight-row"><span className="hero-insight-dot" /><span className="hero-text-line short" /></div>
      </div>
      <div className="hero-participant hero-participant-one">A</div><div className="hero-participant hero-participant-two">M</div>
      <div className="hero-live-chip"><i /> {recording ? 'RECORDING' : 'AI MEETING NOTES'}</div>
      <div className="hero-mic-tag"><Mic2 size={13} /> AUDIO → INSIGHT</div>
    </div>
  )
}
