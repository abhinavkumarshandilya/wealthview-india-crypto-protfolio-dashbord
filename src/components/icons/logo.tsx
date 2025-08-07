import * as React from "react"

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 text-primary"
      {...props}
    >
      <path d="M3 12l3-9 3 9-3 9-3-9Z" />
      <path d="M12 3l3 9-3 9-3-9 3-9Z" />
      <path d="M21 12l-3-9-3 9 3 9 3-9Z" />
    </svg>
  )
}
