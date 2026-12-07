import type { Mode } from '../types/project'

const phoneNumber = '5519987690958'

const messageByMode: Record<Mode, string> = {
  freela: 'Oi, vim pelo seu portfólio de freelancer e gostaria de discutir sobre meu projeto!',
  dev: 'Oi, vim pelo seu portfólio de desenvolvedor e gostaria de marcar uma conversa com você!',
  mkt: 'Oi, vim pelo seu portfólio de marketing e gostaria de discutir sobre meu projeto!',
}

export default function getWhatsAppLink(mode: Mode): string {
  const url = new URL(`https://wa.me/${phoneNumber}`)
  url.searchParams.set('text', messageByMode[mode])
  return url.toString()
}