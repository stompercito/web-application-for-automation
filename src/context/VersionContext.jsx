import { createContext, useContext, useState } from 'react'

const VersionContext = createContext()

export function VersionProvider({ children }) {
  const [version, setVersionState] = useState(() => {
    const saved = localStorage.getItem('shoptest-version')
    return saved ? parseInt(saved) : 1
  })

  const setVersion = (v) => {
    localStorage.setItem('shoptest-version', String(v))
    setVersionState(v)
  }

  return (
    <VersionContext.Provider value={{ version, setVersion }}>
      {children}
    </VersionContext.Provider>
  )
}

export function useVersion() {
  return useContext(VersionContext)
}
