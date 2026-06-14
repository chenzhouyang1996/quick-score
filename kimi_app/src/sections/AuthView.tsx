import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, LockKeyhole, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface AuthViewProps {
  onBack: () => void;
  onSignIn: (username: string, password: string) => { ok: boolean; message?: string };
  onSignUp: (username: string, password: string) => { ok: boolean; message?: string };
}

export function AuthView({ onBack, onSignIn, onSignUp }: AuthViewProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  function submit() {
    const trimmedUser = username.trim();
    const trimmedPassword = password.trim();
    if (!trimmedUser || !trimmedPassword) {
      setMessage('请输入用户名和密码。');
      return;
    }

    const result = mode === 'signin'
      ? onSignIn(trimmedUser, trimmedPassword)
      : onSignUp(trimmedUser, trimmedPassword);

    if (!result.ok) {
      setMessage(result.message || '操作失败。');
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-[28px] border border-[#242430] bg-[#141419] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
      >
        <button onClick={onBack} className="mb-6 inline-flex items-center gap-2 text-sm text-[#8A8A9A] hover:text-white">
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="mb-6">
          <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00FF88]/10">
            <LockKeyhole className="w-6 h-6 text-[#00FF88]" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">学员登录</h1>
          <p className="text-sm text-[#8A8A9A]">
            登录后才能开始正式测试。当前版本会在本机浏览器中保存你的进度，下次登录可以继续。
          </p>
        </div>

        <div className="mb-5 flex rounded-full border border-[#2A2A35] bg-[#101017] p-1">
          {([
            ['signin', '登录'],
            ['signup', '注册']
          ] as const).map(([nextMode, label]) => (
            <button
              key={nextMode}
              type="button"
              onClick={() => {
                setMode(nextMode);
                setMessage(null);
              }}
              className={`flex-1 rounded-full px-4 py-2 text-sm transition-all ${
                mode === nextMode ? 'bg-[#F4F1E8] text-[#111111]' : 'text-[#9A9AA6] hover:text-[#F4F1E8]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#777F96]">Username</label>
            <div className="relative">
              <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E657A]" />
              <Input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="border-[#2A2A35] bg-[#0F0F15] pl-10 text-white"
                placeholder="student01"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-[#777F96]">Password</label>
            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E657A]" />
              <Input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="border-[#2A2A35] bg-[#0F0F15] pl-10 text-white"
                placeholder="••••••••"
              />
            </div>
          </div>
        </div>

        {message && (
          <div className="mt-4 rounded-xl border border-[#7A2E35] bg-[#311318] px-4 py-3 text-sm text-[#FF9A9A]">
            {message}
          </div>
        )}

        <Button
          onClick={submit}
          className="mt-6 w-full bg-[#00FF88] hover:bg-[#00E67A] text-[#0A0A0F] font-semibold py-6 rounded-xl"
        >
          {mode === 'signin' ? '登录并继续' : '注册并开始'}
        </Button>
      </motion.div>
    </div>
  );
}
