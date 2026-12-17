import { useEffect } from 'react'

const BASE = 'Ganesh Chain Machine'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${BASE}`
      : `${BASE} | Gold Jewellery Chain Making Machines`
  }, [title])
}
