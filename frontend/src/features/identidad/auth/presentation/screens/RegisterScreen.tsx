import type { FormEvent } from 'react'
import AuthField from '../forms/AuthField'
import AuthLayout from '../components/AuthLayout'

type RegisterScreenProps = {
  onLogin: () => void
  onHome: () => void
  onSubmit: (credentials: { nombre: string; username: string; email: string; password: string; patrocinador: string }) => void
  feedback: string
  feedbackIsError: boolean
  submitting: boolean
  sponsorUsername?: string
}

function validatePasswords(form: HTMLFormElement) {
  const password = form.elements.namedItem('password')
  const confirmPassword = form.elements.namedItem('confirmPassword')

  if (!(password instanceof HTMLInputElement) || !(confirmPassword instanceof HTMLInputElement)) {
    throw new Error('Registration form is missing password fields.')
  }

  const passwordsMatch = password.value === confirmPassword.value
  confirmPassword.setCustomValidity(passwordsMatch ? '' : 'Las contraseñas no coinciden.')
  return passwordsMatch
}

function RegisterScreen({
  onLogin,
  onHome,
  onSubmit,
  feedback,
  feedbackIsError,
  submitting,
  sponsorUsername,
}: RegisterScreenProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validatePasswords(event.currentTarget)) {
      event.currentTarget.reportValidity()
      return
    }

    const formData = new FormData(event.currentTarget)
    onSubmit({
      nombre: String(formData.get('name')),
      username: String(formData.get('username')),
      email: String(formData.get('email')),
      password: String(formData.get('password')),
      patrocinador: String(formData.get('patrocinador')),
    })
  }

  return (
    <AuthLayout
      eyebrow="Crea tu espacio de inversión"
      title="Empieza con Kayro"
      description="Regístrate para explorar y gestionar tus inversiones desde un solo lugar."
      onHome={onHome}
      footer={
        <>
          ¿Ya tienes una cuenta?{' '}
          <button type="button" onClick={onLogin} className="font-semibold text-(--primario) transition hover:text-(--secundario)">
            Inicia sesión
          </button>
        </>
      }
    >
      <form
        onSubmit={handleSubmit}
        onInput={(event) => validatePasswords(event.currentTarget)}
        className="space-y-4"
      >
        <AuthField
          id="register-name"
          name="name"
          label="Nombre completo"
          placeholder="Tu nombre"
          autoComplete="name"
        />
        <AuthField
          id="register-username"
          name="username"
          label="Nombre de usuario"
          placeholder="Elige un nombre de usuario"
          autoComplete="username"
          minLength={3}
          pattern="^[^\s]+$"
          title="El nombre de usuario no puede contener espacios."
        />
        <AuthField
          id="register-email"
          name="email"
          type="email"
          label="Correo electrónico"
          placeholder="nombre@empresa.com"
          autoComplete="email"
          pattern="^[^\s]+$"
          title="El correo electrónico no puede contener espacios."
        />
        <AuthField
          id="register-password"
          name="password"
          type="password"
          label="Contraseña"
          placeholder="Al menos 8 caracteres"
          autoComplete="new-password"
          minLength={8}
        />
        <AuthField
          id="register-confirm-password"
          name="confirmPassword"
          type="password"
          label="Confirmar contraseña"
          placeholder="Repite tu contraseña"
          autoComplete="new-password"
          minLength={8}
        />
        <AuthField
          id="register-sponsor"
          name="patrocinador"
          label="Nombre del patrocinador"
          placeholder={sponsorUsername ? '' : 'Nombre del patrocinador'}
          autoComplete="username"
          defaultValue={sponsorUsername}
          readOnly={Boolean(sponsorUsername)}
          pattern="^[^\s]+$"
          title="El nombre del patrocinador no puede contener espacios."
        />
        {sponsorUsername && (
          <p className="-mt-2 text-xs text-[color-mix(in_srgb,var(--text-primary)_58%,var(--background))]">
            Patrocinador asignado desde el enlace de invitación.
          </p>
        )}

        <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-5 text-[color-mix(in_srgb,var(--text-primary)_65%,var(--background))]">
          <input
            type="checkbox"
            name="terms"
            required
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-(--border) accent-(--primario) focus:ring-(--primario)"
          />
          <span>Acepto los términos de servicio y el aviso de privacidad.</span>
        </label>

        {feedback && (
          <p
            role={feedbackIsError ? 'alert' : 'status'}
            className={`rounded-xl px-4 py-3 text-sm leading-5 ${
              feedbackIsError
                ? 'bg-[color-mix(in_srgb,var(--error)_8%,var(--background))] text-(--error)'
                : 'bg-[color-mix(in_srgb,var(--primario)_6%,var(--background))] text-(--primario)'
            }`}
          >
            {feedback}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-(--quinario) px-5 text-sm font-semibold text-(--background) shadow-[0_8px_20px_-10px_color-mix(in_srgb,var(--quinario)_75%,transparent)] transition hover:bg-(--secundario) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primario) disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Creando cuenta…' : 'Crear cuenta'}
          {!submitting && <span aria-hidden="true">→</span>}
        </button>
      </form>
    </AuthLayout>
  )
}

export default RegisterScreen
