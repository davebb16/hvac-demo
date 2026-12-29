import { useId, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Lock, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { site } from '@/config/site'
import { services } from '@/data/services'
import { useSubmitLead } from '@/hooks/use-submit-lead'
import { formatPhone, isValidPhone } from '@/lib/leads'
import { cn } from '@/lib/utils'

const OTHER = 'Not sure / something else'
const serviceOptions = [...services.map((s) => s.name), OTHER]

interface LeadFormProps {
  /** Where the lead came from (page slug), sent with the submission */
  source: string
  title?: string
  subtitle?: string
  defaultService?: string
  /** Adds an optional 4th field for details (contact page) */
  withDetails?: boolean
  submitLabel?: string
  className?: string
}

type Errors = Partial<Record<'name' | 'phone' | 'service', string>>

export function LeadForm({
  source,
  title = 'Get Help Now',
  subtitle = 'Tell us what’s going on. A real person calls you back.',
  defaultService,
  withDetails = false,
  submitLabel = 'Request My Callback',
  className,
}: LeadFormProps) {
  const id = useId()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(defaultService ?? '')
  const [details, setDetails] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const mutation = useSubmitLead()

  /** Clears a field's error as soon as the user edits it. */
  function clearError(key: keyof Errors) {
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(): Errors {
    const next: Errors = {}
    if (!name.trim()) next.name = 'Please enter your name.'
    if (!isValidPhone(phone)) next.phone = 'Please enter a 10-digit phone number.'
    if (!service) next.service = 'Please pick a service.'
    return next
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.values(next).some(Boolean)) return
    mutation.mutate({ name: name.trim(), phone, service, details: details.trim() || undefined, source })
  }

  if (mutation.isSuccess) {
    return (
      <div className={cn('rounded-2xl bg-white p-6 text-center shadow-2xl shadow-navy-900/40 sm:p-8', className)} role="status">
        <CheckCircle2 className="mx-auto size-12 text-call" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-extrabold text-navy">Got it, {name.split(' ')[0]}.</h2>
        <p className="mt-2 text-muted-foreground">
          We’ll call <span className="font-semibold text-foreground">{phone}</span> within {site.callbackMinutes} minutes.
          Need us faster?
        </p>
        <Button asChild variant="call" size="lg" className="mt-5 w-full">
          <a href={site.phone.href}>
            <Phone aria-hidden="true" /> Call {site.phone.display}
          </a>
        </Button>
      </div>
    )
  }

  const fieldError = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-1.5 text-sm font-medium text-destructive">
        {errors[key]}
      </p>
    ) : null

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      className={cn('rounded-2xl bg-white p-6 text-foreground shadow-2xl shadow-navy-900/40 sm:p-7', className)}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id={`${id}-title`} className="text-2xl font-extrabold text-navy">
          {title}
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-call/10 px-2.5 py-1 text-xs font-bold text-call">
          <span className="size-2 animate-pulse rounded-full bg-call" aria-hidden="true" />
          On call 24/7
        </span>
      </div>
      <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>

      <div className="mt-5 space-y-4">
        <div>
          <Label htmlFor={`${id}-name`} className="font-semibold">
            Name
          </Label>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              clearError('name')
            }}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className="mt-1.5 h-12 text-base"
            placeholder="First and last name"
          />
          {fieldError('name')}
        </div>

        <div>
          <Label htmlFor={`${id}-phone`} className="font-semibold">
            Phone
          </Label>
          <Input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(formatPhone(e.target.value))
              clearError('phone')
            }}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
            className="mt-1.5 h-12 text-base tabular-nums"
            placeholder="(816) 555-0123"
          />
          {fieldError('phone')}
        </div>

        <div>
          <Label htmlFor={`${id}-service`} className="font-semibold">
            What do you need?
          </Label>
          <Select
            value={service}
            onValueChange={(v) => {
              setService(v)
              clearError('service')
            }}
            name="service"
          >
            <SelectTrigger
              id={`${id}-service`}
              aria-invalid={!!errors.service}
              aria-describedby={errors.service ? `${id}-service-error` : undefined}
              className="mt-1.5 h-12 text-base"
            >
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              {serviceOptions.map((opt) => (
                <SelectItem key={opt} value={opt} className="py-2.5 text-base">
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {fieldError('service')}
        </div>

        {withDetails && (
          <div>
            <Label htmlFor={`${id}-details`} className="font-semibold">
              Anything we should know? <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id={`${id}-details`}
              name="details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
              className="mt-1.5 text-base"
              placeholder="e.g. AC is blowing warm air, best time to reach me is after 3pm"
            />
          </div>
        )}
      </div>

      {mutation.isError && (
        <p className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm font-medium text-destructive" role="alert">
          Something went wrong sending your request. Please call us at{' '}
          <a href={site.phone.href} className="underline">
            {site.phone.display}
          </a>
          .
        </p>
      )}

      <Button type="submit" variant="navy" size="xl" className="mt-6 w-full" disabled={mutation.isPending}>
        {mutation.isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
        {mutation.isPending ? 'Sending…' : submitLabel}
      </Button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <Lock className="size-3.5" aria-hidden="true" />
        We call back within {site.callbackMinutes} minutes. No spam.
      </p>
    </form>
  )
}
