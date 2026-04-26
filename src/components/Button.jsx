export default function Button({
  children,
  onClick,
  style = {},
  variant = 'primary',
  disabled = false,
  type = 'button'
}) {
  const baseStyles = {
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '14px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s',
    padding: '10px 22px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    opacity: disabled ? 0.5 : 1,
  }

  const variants = {
    primary: {
      ...baseStyles,
      backgroundColor: '#6B2D8B',
      color: 'white',
      boxShadow: '0 2px 8px rgba(107, 45, 139, 0.3)',
    },
    secondary: {
      ...baseStyles,
      backgroundColor: 'white',
      color: '#6B2D8B',
      border: '1px solid #6B2D8B',
    },
    danger: {
      ...baseStyles,
      backgroundColor: '#E74C3C',
      color: 'white',
    },
    ghost: {
      ...baseStyles,
      backgroundColor: 'transparent',
      color: '#6B2D8B',
    },
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...variants[variant],
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          if (variant === 'primary') {
            e.currentTarget.style.backgroundColor = '#9B59B6'
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(107, 45, 139, 0.4)'
          }
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          if (variant === 'primary') {
            e.currentTarget.style.backgroundColor = '#6B2D8B'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(107, 45, 139, 0.3)'
          }
        }
      }}
    >
      {children}
    </button>
  )
}
