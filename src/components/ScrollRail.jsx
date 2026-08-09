import { SECTION_LABELS } from '../data/content'
import { useActiveSection } from '../hooks/useReveal'

const ScrollRail = () => {
  const activeIndex = useActiveSection()

  return (
    <div className="rail" aria-hidden="true">
      <span>{String(SECTION_LABELS.length).padStart(2, '0')}</span>
      <div className="rail__line" />
      <span>{SECTION_LABELS[activeIndex] ?? SECTION_LABELS[0]}</span>
      <div className="rail__line" />
      <span>{String(activeIndex + 1).padStart(2, '0')}</span>
    </div>
  )
}

export default ScrollRail
