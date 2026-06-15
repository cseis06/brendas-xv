import { Church } from 'lucide-react'
import EventSection from './ui/EventSection'
import { EVENT } from '../constants/data'

export default function Ceremony() {
  return (
    <EventSection
      eyebrow="En la Iglesia"
      icon={<Church className="w-9 h-9" strokeWidth={1.3} />}
      title="La Misa"
      date={EVENT.ceremony.date}
      time={EVENT.ceremony.time}
      venue={EVENT.ceremony.venue}
      mapsUrl={EVENT.ceremony.mapsUrl}
      whatsappUrl={EVENT.ceremony.whatsappUrl}
      whatsappLabel="Confirmar asistencia a la Misa"
      bg="cream"
    />
  )
}
