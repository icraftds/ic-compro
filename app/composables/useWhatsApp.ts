export function useWhatsApp() {
  const { settings } = useCms()
  return (message = 'Halo iCraft, saya ingin berkonsultasi.') => {
    const number = settings.value.whatsappNumber?.replace(/\D/g, '') || '6285174264123'
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
  }
}
