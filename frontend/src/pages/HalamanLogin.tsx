import { useState } from 'react'
import { Eye, EyeOff, AlertCircle, Briefcase } from 'lucide-react'
import loginCharacters from '../assets/login-characters.png'

interface HalamanLoginProps {
  onLoginSuccess: (user: { nama: string; email: string; role: string }) => void
}

export default function HalamanLogin({ onLoginSuccess }: HalamanLoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [infoMessage, setInfoMessage] = useState<string | null>(null)

  const [emailTouched, setEmailTouched] = useState(false)
  const [passwordTouched, setPasswordTouched] = useState(false)

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  const isPasswordValid = password.length >= 6

  const emailError =
    emailTouched && !email.trim()
      ? 'Alamat email wajib diisi.'
      : emailTouched && !isEmailValid
        ? 'Format alamat email tidak valid.'
        : null

  const passwordError =
    passwordTouched && !password
      ? 'Kata sandi wajib diisi.'
      : passwordTouched && !isPasswordValid
        ? 'Kata sandi minimal 6 karakter.'
        : null

  const completeSignIn = (userEmail: string) => {
    setIsLoading(true)
    setErrorMessage(null)
    setInfoMessage(null)

    setTimeout(() => {
      setIsLoading(false)
      const user = {
        nama: 'Bambang Hartono, S.T., M.M.',
        email: userEmail,
        role: 'Kepala Divisi Operasional',
      }
      localStorage.setItem('kinerja_user', JSON.stringify(user))
      onLoginSuccess(user)
    }, 450)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setEmailTouched(true)
    setPasswordTouched(true)
    setInfoMessage(null)

    if (!email.trim() || !password) {
      setErrorMessage('Harap masukkan alamat email dan kata sandi Anda.')
      return
    }

    if (!isEmailValid || !isPasswordValid) {
      setErrorMessage('Harap periksa kembali alamat email dan kata sandi Anda.')
      return
    }

    completeSignIn(email.trim())
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#F1F3F7_0%,#E2E7EE_100%)] p-4 sm:p-6 lg:p-10">
      {/* Main Outer White Card */}
      <div className="grid w-full max-w-[920px] grid-cols-1 overflow-hidden rounded-[28px] bg-white p-5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] sm:p-7 lg:grid-cols-2 lg:gap-4">
        {/* Left Orange Promo Card */}
        <div className="relative hidden flex-col justify-between overflow-hidden rounded-[26px] bg-[linear-gradient(155deg,#FF6E1A_0%,#FF7D27_45%,#FFA86B_80%,#FFD0A8_100%)] px-9 pt-10 pb-0 text-white lg:flex">
          {/* Subtle luminous glow behind characters */}
          <div className="pointer-events-none absolute -bottom-12 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/20 blur-3xl" />

          {/* Copywriting */}
          <div className="relative z-10">
            <h1 className="text-[34px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
              Kelola kinerja
              <br />
              karyawan dengan
              <br />
              <span className="relative inline-block">
                dashboard kami.
                <svg
                  viewBox="0 0 250 14"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 left-0 h-3.5 w-[104%]"
                >
                  <path
                    d="M2 10.5C72 2.5 172 1.5 246 7.5"
                    stroke="rgba(255,255,255,0.92)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-[300px] text-[12.5px] leading-[1.6] text-white/90">
              Pantau perkembangan hasil kerja dan rekap capaian staf harian,
              bulanan, hingga tahunan secara terukur.
            </p>
          </div>

          {/* Two 3D Characters anchored at bottom */}
          <div className="relative z-10 mt-6 flex items-end justify-center">
            <img
              src={loginCharacters}
              alt="Ilustrasi tim dashboard rekap kinerja"
              className="pointer-events-none block h-auto w-[90%] max-w-[330px] select-none object-contain"
            />
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col items-center justify-center px-3 py-6 sm:px-8 lg:py-8">
          <div className="w-full max-w-[340px]">
            {/* Brand Logo */}
            <div className="flex items-center justify-center gap-2.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF7324] text-white shadow-xs">
                <Briefcase size={21} />
              </div>
              <span className="text-[19px] font-bold tracking-tight text-[#111827]">
                Kinerja<span className="text-[#FF7324]">Hub</span>
              </span>
            </div>

            {/* Heading */}
            <div className="mt-5 text-center">
              <h2 className="text-[26px] font-bold tracking-[-0.02em] text-[#111827]">
                Selamat Datang
              </h2>
              <p className="mt-1 text-[12px] text-[#8E95A2]">
                Silahkan Login 
              </p>
            </div>

            {/* Inline Alert / Info Feedback */}
            {errorMessage && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-[10px] border border-red-200 bg-red-50 px-3 py-2 text-[11px] text-red-700"
              >
                <AlertCircle size={14} className="shrink-0 text-red-500" />
                <span>{errorMessage}</span>
              </div>
            )}

            {infoMessage && (
              <div
                role="status"
                className="mt-4 rounded-[10px] border border-orange-200 bg-orange-50 px-3 py-2 text-[11px] text-orange-800"
              >
                {infoMessage}
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} noValidate className="mt-7">
              <div className="space-y-3.5">
                {/* Email Input */}
                <div>
                  <label htmlFor="email" className="sr-only">
                    Alamat email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (errorMessage) setErrorMessage(null)
                    }}
                    onBlur={() => setEmailTouched(true)}
                    placeholder="Alamat email"
                    autoComplete="username"
                    spellCheck={false}
                    enterKeyHint="next"
                    required
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? 'email-error' : undefined}
                    className={`w-full rounded-[12px] border bg-[#F4F5F7] px-4 py-3.5 text-[13px] text-[#111827] placeholder:text-[#9CA3AF] transition outline-none ${
                      emailError
                        ? 'border-red-300 bg-white focus:border-red-500'
                        : 'border-transparent focus:border-[#FF7324] focus:bg-white'
                    }`}
                  />
                  {emailError && (
                    <p
                      id="email-error"
                      className="mt-1 pl-1 text-[11px] text-red-600"
                    >
                      {emailError}
                    </p>
                  )}
                </div>

                {/* Password Input */}
                <div>
                  <label htmlFor="password" className="sr-only">
                    Kata sandi
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        if (errorMessage) setErrorMessage(null)
                      }}
                      onBlur={() => setPasswordTouched(true)}
                      placeholder="Kata sandi"
                      autoComplete="current-password"
                      enterKeyHint="done"
                      required
                      aria-invalid={Boolean(passwordError)}
                      aria-describedby={
                        passwordError ? 'password-error' : undefined
                      }
                      className={`w-full rounded-[12px] border bg-[#F4F5F7] py-3.5 pl-4 pr-11 text-[13px] text-[#111827] placeholder:text-[#9CA3AF] transition outline-none ${
                        passwordError
                          ? 'border-red-300 bg-white focus:border-red-500'
                          : 'border-transparent focus:border-[#FF7324] focus:bg-white'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword
                          ? 'Sembunyikan kata sandi'
                          : 'Tampilkan kata sandi'
                      }
                      aria-pressed={showPassword}
                      className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#6B7280] transition hover:text-[#111827]"
                    >
                      {showPassword ? <Eye size={17} /> : <EyeOff size={17} />}
                    </button>
                  </div>
                  {passwordError && (
                    <p
                      id="password-error"
                      className="mt-1 pl-1 text-[11px] text-red-600"
                    >
                      {passwordError}
                    </p>
                  )}
                </div>
              </div>

              {/* Forgot Password */}
              <div className="mt-2.5 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setEmail('bambang.hartono@perusahaan.co.id')
                    setPassword('atasan123')
                    setEmailTouched(false)
                    setPasswordTouched(false)
                    setErrorMessage(null)
                    setInfoMessage(
                      'Akun demo atasan terisi. Klik Masuk untuk melanjutkan.',
                    )
                  }}
                  className="cursor-pointer text-[11px] font-medium text-[#8E95A2] transition hover:text-[#FF7324]"
                >
                  Lupa kata sandi?
                </button>
              </div>

              {/* Login Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="mt-5 flex w-full cursor-pointer items-center justify-center rounded-[12px] bg-[#FF7424] py-3.5 text-[13px] font-semibold text-white transition hover:bg-[#F26516] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? 'Memproses...' : 'Masuk'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
