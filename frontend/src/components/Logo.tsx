import { useId, type SVGProps } from 'react'

/**
 * 品牌图标：黄→橙渐变底 + 两张叠放的卡片，前卡镂空「* —」（掩码后的凭证）。
 * 自带底色与圆角，直接按尺寸使用（如 h-8 w-8）；与 public/favicon.svg 保持同一图形。
 */
export function Logo(props: SVGProps<SVGSVGElement>) {
  // useId 含 «» 等字符，去掉后再用于 url(#id) 引用
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bg = `logo-bg-${uid}`
  const cut = `logo-cut-${uid}`

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbbf24" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
        <mask id={cut}>
          <rect width="32" height="32" fill="#fff" />
          <path
            d="M12.2 15.5v6.2M9.52 17.05l5.36 3.1M14.88 17.05l-5.36 3.1M17.2 18.6h4.4"
            stroke="#000"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <rect width="32" height="32" rx="7.5" fill={`url(#${bg})`} />
      <g fill="#fff" mask={`url(#${cut})`}>
        <rect
          x="6"
          y="7"
          width="19"
          height="13"
          rx="3.6"
          fillOpacity=".5"
          transform="rotate(-11 15.5 13.5)"
        />
        <rect x="6.5" y="11.5" width="19.5" height="14.2" rx="3.8" />
      </g>
    </svg>
  )
}
