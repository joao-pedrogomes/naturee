import { Fragment, type ReactNode } from 'react'

/** Typed by editors in a text to show the e-mail set in Configurações, so no address is ever hard-coded in copy. */
export const EMAIL_TOKEN = '{email}'

/** Replaces every {email} in the text with a mailto link to the configured address. */
export function withSiteEmail(text: string, email: string): ReactNode {
  if (!text.includes(EMAIL_TOKEN)) return text
  const parts = text.split(EMAIL_TOKEN)
  return parts.map((part, index) => (
    <Fragment key={index}>
      {part}
      {index < parts.length - 1 ? (
        <a href={`mailto:${email}`} className="font-semibold text-teal underline underline-offset-4 hover:text-olive-deep">
          {email}
        </a>
      ) : null}
    </Fragment>
  ))
}
