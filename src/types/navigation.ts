export interface NavItem {
  name: string
  href: string
  external?: boolean
}

export interface NavSection {
  title: string
  items: NavItem[]
}
