'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthCard } from '@/components/AuthCard';
import { FormInput } from '@/components/FormInput';
import { UIButton } from '@/components/UIButton';
import { useAuthStore } from '@/lib/auth-store';

export default function RegisterPage() {
  const router = useRouter();
  const register = useAuthStore((state) => state.register);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setError('As senhas não conferem.');
      return;
    }

    setLoading(true);
    setError(null);

    const result = register({ username, email, password });
    if (!result.success) {
      setError(result.message ?? 'Não foi possível concluir o cadastro.');
      setLoading(false);
      return;
    }

    router.push('/profile');
  };

  return (
    <AuthCard
      title="Crie sua conta"
      subtitle="Participe do ranking diário e dispute contas lendárias de Free Fire."
      footer={
        <>
          Já é membro?{' '}
          <Link href="/login" className="font-semibold text-primary hover:text-primary-dark">
            Fazer login
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <FormInput
          label="Nome de usuário"
          placeholder="Ex: SniperPro"
          required
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
        <FormInput
          label="E-mail"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <FormInput
          label="Senha"
          type="password"
          autoComplete="new-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <FormInput
          label="Confirmar senha"
          type="password"
          autoComplete="new-password"
          required
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
        {error ? <span className="text-sm text-red-400">{error}</span> : null}
        <UIButton type="submit" disabled={loading}>
          {loading ? 'Criando conta...' : 'Cadastrar e entrar'}
        </UIButton>
      </form>
    </AuthCard>
  );
}
