export default function Modal({ isOpen = true, onClose, title, children, size = 'md' }) {
  if (isOpen === false) return null

  const sizes = {
    sm: '400px',
    md: '560px',
    lg: '800px',
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.45)',
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '28px',
          maxWidth: sizes[size],
          width: '90%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
          zIndex: 50,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid #F0F0F0' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#1A1A1A', margin: 0 }}>{title}</h2>
          <button
            onClick={onClose}
            style={{ backgroundColor: 'transparent', border: 'none', fontSize: '28px', color: '#999', cursor: 'pointer', padding: 0, width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
