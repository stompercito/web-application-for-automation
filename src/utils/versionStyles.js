export function getVersionTheme(version) {
  const themes = {
    1: { primary: '#e74c3c', label: 'V1 - Many UI Bugs', color: '#991b1b', bg: '#fee2e2' },
    2: { primary: '#2563eb', label: 'V2 - Backend Bugs', color: '#9a3412', bg: '#ffedd5' },
    3: { primary: '#2563eb', label: 'V3 - Hidden Bug', color: '#166534', bg: '#dcfce7' },
  }
  return themes[version] || themes[1]
}
