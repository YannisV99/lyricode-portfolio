import { library, type IconDefinition } from '@fortawesome/fontawesome-svg-core'

import {
  faBars,
  faXmark,
  faStar,
  faAngleRight,
  faPhone,
  faBug,
} from '@fortawesome/free-solid-svg-icons'

import {
  faHtml5,
  faCss3,
  faTypescript,
  faSass,
  faVuejs,
  faPostgresql,
} from '@fortawesome/free-brands-svg-icons'

library.add(
  ...([
    faBars,
    faXmark,
    faStar,
    faAngleRight,
    faPhone,
    faBug,
    faHtml5,
    faCss3,
    faTypescript,
    faSass,
    faVuejs,
    faPostgresql,
  ] as unknown as IconDefinition[]),
)
