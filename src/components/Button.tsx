import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import Icon from './Icon'

type ButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'quiet'
  hideIcon?: boolean
} & (AnchorHTMLAttributes<HTMLAnchorElement> | ButtonHTMLAttributes<HTMLButtonElement>)

export default function Button({
  children,
  variant = 'primary',
  hideIcon = false,
  className = '',
  ...props
}: ButtonProps) {
  const classes = `button button-${variant} ${className}`.trim()

  if ('href' in props && props.href) {
    return (
      <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <span>{children}</span>
        {!hideIcon && <Icon name="arrow-up-right" size={16} className="btn-icon" />}
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      <span>{children}</span>
      {!hideIcon && <Icon name="arrow-up-right" size={16} className="btn-icon" />}
    </button>
  )
}
