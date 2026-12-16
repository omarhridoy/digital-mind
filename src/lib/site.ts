export const site = {
  name: 'The Digital Mind',
  description: 'A portfolio about building with curiosity and rebuilding with purpose.',
} as const

export function getPageTitle(page?: string): string {
  return page ? `${page} | ${site.name}` : site.name
}
