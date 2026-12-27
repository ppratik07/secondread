import { useEffect, useId, useRef, useState } from 'react'
import { isEmail, saveLead } from './leads.js'

export const CTA = 'Get my free scorecard'

export default function CaptureForm({ source, tier }) {
  const id = useId()
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const successRef = useRef(null)

  useEffect(() => {
    if (status === 'done') successRef.current?.focus({ preventScroll: true })
  }, [status])

  async function onSubmit(event) {
    event.preventDefault()
    if (status === 'sending') return
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email')).trim()

    if (!isEmail(email)) {
      setError('Enter a valid email address, like you@yourapp.com.')
      return
    }
    // Honeypot: people never see this field. Drop the submission without saying so.
    if (data.get('company_website')) {
      setStatus('done')
      return
    }

    setError('')
    setStatus('sending')
    try {
      await saveLead({ email, source, tier })
      setStatus('done')
    } catch (cause) {
      console.error(cause)
      setError("That didn't save. Check your connection and try again.")
      setStatus('idle')
    }
  }

  if (status === 'done') {
    return (
      <div className="success enter" role="status" tabIndex={-1} ref={successRef}>
        <p>
          <strong>You're on the founding-user list.</strong> We're opening access in small
          batches — you'll get one email with your personal scan link, and your first scorecard
          is free. Nothing to do until then.
        </p>
      </div>
    )
  }

  return (
    <form className="capture" onSubmit={onSubmit} noValidate>
      <div className="capture-row">
        <label className="visually-hidden" htmlFor={`${id}-email`}>
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@yourapp.com"
          maxLength={254}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-error ${id}-note`}
        />
        <button className="button primary" type="submit" aria-disabled={status === 'sending'}>
          {CTA}
        </button>
      </div>
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this field empty</label>
        <input id={`${id}-website`} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="form-error" id={`${id}-error`} role="alert">
        {error}
      </p>
      <p className="small muted" id={`${id}-note`}>
        No spam, no list-selling. One email when your batch opens, nothing else.
      </p>
    </form>
  )
}
