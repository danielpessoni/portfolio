import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'quiet'
} & (AnchorHTMLAttributes<HTMLAnchorElement> | ButtonHTMLAttributes<HTMLButtonElement>)

export default function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const classes = `button button-${variant} ${className}`.trim()
  if ('href' in props && props.href) {
    return <a className={classes} {...props as AnchorHTMLAttributes<HTMLAnchorElement>}>{children}<span aria-hidden="true">↗</span></a>
  }
  return <button className={classes} {...props as ButtonHTMLAttributes<HTMLButtonElement>}>{children}</button>
}