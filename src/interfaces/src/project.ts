export interface ProjectInterface {
  id: string
  title: string
  color: string
  brandColor: string
  brandName: string
  description: string
  tagList: string[]
}

export interface ProjectDetailInterface {
  id: string
  title: string
  subtitle: string
  logo: string
  officialSite?: string
  subSegment?: SubSegmentInterface[]
}

export interface HighlightInterface {
  title: string
  description: string
  icon?: string
}

export interface ShowcaseInterface {
  title: string
  type: 'image' | 'video'
  src: string
  caption?: string
}

export interface SubSegmentInterface {
  id: 'status' | 'kiosk' | 'admin' | 'super' | 'user'
  label: string
  overview: {
    description: string
    problems: string[]
  }
  highlights: HighlightInterface[]
  showcase: ShowcaseInterface[]
}
