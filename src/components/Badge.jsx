export default function Badge({ label, variant = 'default' }) {
  const variants = {
    'Planning': 'bg-blue-100 text-blue-800',
    'In Delivery': 'bg-amber-100 text-amber-800',
    'Completed': 'bg-green-100 text-green-800',
    'Invoiced': 'bg-purple-100 text-purple-800',
    'Normal Lead': 'bg-gray-100 text-gray-800',
    'Hot Lead': 'bg-red-100 text-red-800',
    'Closed Lead': 'bg-green-100 text-green-800',
    'default': 'bg-gray-100 text-gray-800',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${variants[label] || variants.default}`}>
      {label}
    </span>
  )
}
