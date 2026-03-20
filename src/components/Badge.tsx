// definisi props
interface BadgeProps {
  label: string
  color: 'green' | 'yellow' | 'red'
}

function Badge({ label, color }: BadgeProps) {
  const styles = {
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800',
  }

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${styles[color]}`}
    >
      {label}
    </span>
  )
}

export default Badge
