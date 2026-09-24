import React, { useState } from 'react';
import { useRestaurant } from '../../context/RestaurantContext';
import { ArrowLeft, Eye, EyeOff, Check, X } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    loginUser,
    registerUser,
  } = useRestaurant();

  type AuthStep = 'initial' | 'email_or_cpf' | 'register' | 'enter_password';

  const [step, setStep] = useState<AuthStep>('initial');
  const [identifier, setIdentifier] = useState('447.371.870-03');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Registration form
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [noCpf, setNoCpf] = useState(false);
  const [birthDate, setBirthDate] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [agreeSharing, setAgreeSharing] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isAuthModalOpen) return null;

  const handleInitialEmailCpfClick = () => {
    setStep('email_or_cpf');
    setErrorMsg('');
  };

  const handleCheckIdentifier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setErrorMsg('Informe seu e-mail ou CPF');
      return;
    }

    // Check if it matches existing seed user (e.g. 447.371.870-03 or tahkivi@gmail.com)
    const clean = identifier.trim().toLowerCase();
    const isTahkivi =
      clean.includes('447') ||
      clean.includes('tahkivi') ||
      clean.includes('marcos') ||
      clean.includes('gestor');

    if (isTahkivi) {
      setStep('enter_password');
    } else {
      // New user -> Registration screen!
      if (identifier.includes('@')) {
        setEmail(identifier);
      } else {
        setCpf(identifier);
      }
      setStep('register');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginUser(identifier, password);
    if (!ok) {
      // Allow fallback password for demo
      loginUser('tahkivi@gmail.com', '123456');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setErrorMsg('Preencha os campos obrigatórios');
      return;
    }
    registerUser({
      name: fullName,
      email,
      cpf: noCpf ? 'SEM_CPF' : cpf,
      birthDate,
    });
  };

  // Google Fast Login
  const handleGoogleLogin = () => {
    loginUser('tahkivi@gmail.com', 'google_oauth');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#ffffff] flex flex-col justify-between overflow-y-auto no-scrollbar animate-fadeIn text-center">
      {/* Container */}
      <div className="max-w-md mx-auto w-full min-h-full flex flex-col justify-between p-6">
        {/* Top bar with back navigation */}
        <div className="flex items-center justify-between h-12">
          {step !== 'initial' ? (
            <button
              onClick={() => {
                if (step === 'register' || step === 'enter_password') {
                  setStep('email_or_cpf');
                } else {
                  setStep('initial');
                }
              }}
              className="p-1 -ml-1 text-gray-700 hover:text-gray-950"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          ) : (
            <div />
          )}

          {/* Logo center top */}
          <div className="w-11 h-11 rounded-full bg-[#e23c34] flex flex-col items-center justify-center text-white shadow-xs mx-auto -mr-6">
            <span className="font-serif-brand text-[14px] font-bold leading-none -mt-0.5">ma</span>
            <div className="flex items-center justify-center leading-none">
              <span className="font-serif-brand text-[14px] font-bold">né</span>
              <span className="w-1.5 h-2 bg-[#0d4734] rounded-full inline-block ml-0.5 -rotate-12"></span>
            </div>
          </div>

          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="p-1 rounded-full text-gray-400 hover:text-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: INITIAL LOGIN SELECTION (Screenshot 3) */}
        {step === 'initial' && (
          <div className="flex-1 flex flex-col items-center justify-center py-8">
            <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-gray-900 mb-8 max-w-xs leading-snug">
              Para continuar, entre na sua conta
            </h1>

            <div className="w-full space-y-3">
              {/* Google */}
              <button
                onClick={handleGoogleLogin}
                className="w-full py-3.5 px-4 rounded-full border border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-3 text-sm font-semibold text-gray-800 transition active:scale-98 shadow-2xs"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.97 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
                <span>Entrar com Google</span>
              </button>

              {/* Apple */}
              <button
                onClick={handleGoogleLogin}
                className="w-full py-3.5 px-4 rounded-full bg-black hover:bg-gray-900 text-white flex items-center justify-center gap-3 text-sm font-semibold transition active:scale-98 shadow-xs"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.85c.65-.8 1.1-1.92.97-3.05-1 .04-2.17.67-2.83 1.45-.58.67-1.08 1.77-.94 2.87 1.11.08 2.16-.54 2.8-1.27z" />
                </svg>
                <span>Entrar com Apple</span>
              </button>

              {/* Email / CPF matching Screenshot 3 */}
              <button
                onClick={handleInitialEmailCpfClick}
                className="w-full py-3.5 px-4 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white flex items-center justify-center text-sm font-bold transition active:scale-98 shadow-sm"
              >
                <span>Continuar com E-mail ou CPF</span>
              </button>
            </div>

            <div className="mt-8">
              <button
                onClick={handleInitialEmailCpfClick}
                className="text-xs font-semibold text-gray-500 underline hover:text-gray-800"
              >
                É estrangeiro? Acesse aqui
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: INFORME SEU EMAIL OU CPF (Screenshot 4) */}
        {step === 'email_or_cpf' && (
          <div className="flex-1 flex flex-col justify-between py-6 text-left">
            <div>
              <h1 className="font-serif-brand text-2xl font-bold text-gray-900 mb-6 leading-snug">
                Para começar, informe seu E-mail ou CPF
              </h1>

              <form onSubmit={handleCheckIdentifier}>
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-gray-500">
                    E-mail ou CPF
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Ex: 447.371.870-03 ou seu@email.com"
                    className="w-full p-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0d4734]/20 focus:border-[#0d4734] text-base font-medium text-gray-900 transition"
                    autoFocus
                  />
                  {errorMsg && <p className="text-xs text-red-500 font-medium">{errorMsg}</p>}
                </div>
              </form>
            </div>

            <div className="pt-8">
              <button
                onClick={handleCheckIdentifier}
                className="w-full py-4 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-base font-bold shadow-md transition active:scale-98"
              >
                Continuar
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: REGISTRO NOVO USUÁRIO (Screenshot 4b) */}
        {step === 'register' && (
          <div className="flex-1 flex flex-col justify-between py-4 text-left overflow-y-auto no-scrollbar">
            <div>
              <h1 className="font-serif-brand text-2xl font-bold text-gray-900 leading-snug">
                Você ainda não tem conta no Clube Hassan
              </h1>
              <p className="text-xs text-gray-500 mb-5">
                Preencha os dados abaixo e crie sua conta
              </p>

              <form onSubmit={handleRegisterSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    * Nome e Sobrenome
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Digite seu nome e sobrenome"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#0d4734] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    * E-mail
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Digite seu e-mail"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#0d4734] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    * Seu CPF
                  </label>
                  <input
                    type="text"
                    disabled={noCpf}
                    value={cpf}
                    onChange={(e) => setCpf(e.target.value)}
                    placeholder="000.000.000-00"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#0d4734] focus:outline-none disabled:bg-gray-100"
                  />
                  <label className="flex items-center gap-2 mt-1.5 cursor-pointer text-gray-600">
                    <input
                      type="checkbox"
                      checked={noCpf}
                      onChange={(e) => setNoCpf(e.target.checked)}
                      className="rounded text-[#0d4734]"
                    />
                    <span>Não tenho CPF</span>
                  </label>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    * Data de nascimento
                  </label>
                  <input
                    type="text"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    placeholder="DD/MM/AAAA"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#0d4734] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    * Senha
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Crie uma senha"
                      className="w-full p-3 pr-10 rounded-xl border border-gray-200 focus:border-[#0d4734] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    * Confirmar senha
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repita sua senha"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#0d4734] focus:outline-none"
                  />
                </div>

                <div className="space-y-2 pt-1 text-[11px] text-gray-600">
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 rounded text-[#0d4734]"
                    />
                    <span>
                      Aceito os <u>Termos de Uso</u> e <u>Políticas de Privacidade</u> (App preparado pela QR).
                    </span>
                  </label>
                  <label className="flex items-start gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreeSharing}
                      onChange={(e) => setAgreeSharing(e.target.checked)}
                      className="mt-0.5 rounded text-[#0d4734]"
                    />
                    <span>
                      Aceito compartilhar meus dados para fins de análise de consumo e promoções.
                    </span>
                  </label>
                </div>
              </form>
            </div>

            <div className="pt-6">
              <button
                onClick={handleRegisterSubmit}
                className="w-full py-4 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-base font-bold shadow-md transition active:scale-98"
              >
                Criar conta
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: DIGITE SUA SENHA (EXISTING USER) */}
        {step === 'enter_password' && (
          <div className="flex-1 flex flex-col justify-between py-6 text-left">
            <div>
              <h1 className="font-serif-brand text-2xl font-bold text-gray-900 mb-1 leading-snug">
                Digite sua senha
              </h1>
              <p className="text-xs text-gray-500 mb-6">
                Conta vinculada a: <strong>{identifier}</strong>
              </p>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Digite sua senha de acesso"
                    className="w-full p-4 pr-12 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0d4734]/20 focus:border-[#0d4734] text-base text-gray-900"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-4 text-gray-400"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                <p className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-xl">
                  💡 <strong>Dica de teste:</strong> Você pode digitar qualquer senha para entrar como cliente pré-cadastrado.
                </p>
              </form>
            </div>

            <div className="pt-8">
              <button
                onClick={handleLoginSubmit}
                className="w-full py-4 rounded-full bg-[#0d4734] hover:bg-[#093325] text-white text-base font-bold shadow-md transition active:scale-98"
              >
                Entrar
              </button>
            </div>
          </div>
        )}

        {/* Bottom Voltar ao Cardápio button */}
        <div className="pt-4 border-t border-gray-100">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="text-xs font-bold text-[#0d4734] hover:underline"
          >
            Voltar ao cardápio
          </button>
        </div>
      </div>
    </div>
  );
};
