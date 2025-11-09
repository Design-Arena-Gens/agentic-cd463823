'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthCard } from '@/components/AuthCard';
import { FormInput } from '@/components/FormInput';
import { UIButton } from '@/components/UIButton';
import { useAuthStore } from '@/lib/auth-store';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const result = login({ email, password });
    if (!result.success) {
      setError(result.message ?? 'Erro ao fazer login.');
      setLoading(false);
      return;
    }
    router.push('/profile');
  };

  return (
    <AuthCard
      title="Entre na arena"
      subtitle="Faça login para continuar subindo no ranking diário."
      footer={
        <>
          Ainda não tem conta?{' '}
          <Link href="/register" className="font-semibold text-primary hover:text-primary-dark">
            Cadastre-se
          </Link>
        </>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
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
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error ? <span className="text-sm text-red-400">{error}</span> : null}
        <UIButton type="submit" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar na minha conta'}
        </UIButton>
      </form>
    </AuthCard>
  );
}
