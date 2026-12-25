// the API gives seconds, JavaScript needs milliseconds
export const formatDate = (timestamp: number): string =>
  new Date(timestamp * 1000).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

export const formatTime = (timestamp: number): string =>
  new Date(timestamp * 1000).toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  })