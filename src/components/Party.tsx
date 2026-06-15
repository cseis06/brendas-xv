import EventSection from './ui/EventSection'
import DiscoBallIcon from './ui/DiscoBallIcon'
import { EVENT } from '../constants/data'

export default function Party() {
  return (
    <EventSection
      eyebrow="Recepción"
      icon={<DiscoBallIcon className="w-9 h-9" />}
      title="La Fiesta"
      date={EVENT.party.date}
      time={EVENT.party.time}
      venue={EVENT.party.venue}
      mapsUrl={EVENT.party.mapsUrl}
      whatsappUrl={EVENT.party.whatsappUrl}
      whatsappLabel="Confirmar asistencia a la Fiesta"
      bg="cream"
    />
  )
}
