import { library, type IconDefinition } from '@fortawesome/fontawesome-svg-core'

import {
  faBars,
  faXmark,
  faStar,
  faAngleRight,
  faCode,
  faWandMagicSparkles,
  faMobile,
  faPuzzlePiece,
  faTriangleExclamation,
  faArrowRight,
  faFilm,
  faArrowLeft,
} from '@fortawesome/free-solid-svg-icons'

import {
  faHtml5,
  faCss3,
  faTypescript,
  faSass,
  faVuejs,
  faPostgresql,
  faGithub,
  faFigma,
  faInstagram,
  faWhatsapp,
} from '@fortawesome/free-brands-svg-icons'

library.add(
  ...([
    faBars,
    faXmark,
    faStar,
    faAngleRight,
    faCode,
    faWandMagicSparkles,
    faMobile,
    faPuzzlePiece,
    faTriangleExclamation,
    faArrowRight,
    faFilm,
    faArrowLeft,

    faHtml5,
    faCss3,
    faTypescript,
    faSass,
    faVuejs,
    faPostgresql,
    faGithub,
    faFigma,
    faInstagram,
    faWhatsapp,
  ] as unknown as IconDefinition[]),
)
