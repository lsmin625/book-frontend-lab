import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuthStore } from '../stores/auth.ts'
import styles from './AdminLogin.module.css'

export default function AdminLogin() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)
  const [id, setId] = useState('')
  const [password, setPassword] = useState('')
  const [failed, setFailed] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    const ok = await login(id, password)
    setFailed(!ok)
    if (ok) navigate('/admin/stores/101/menus', { replace: true })
  }

  return (
    <>
      <h1>사장님 로그인</h1>
      <form className={styles.form} onSubmit={submit}>
        <label>
          아이디 <input value={id} onChange={(event) => setId(event.target.value)} name="id" autoComplete="username" />
        </label>
        <label>
          비밀번호{' '}
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            name="password"
            type="password"
            autoComplete="current-password"
          />
        </label>
        {failed && <p className={styles.error}>아이디나 비밀번호가 맞지 않습니다</p>}
        <button className={styles.submit}>로그인</button>
      </form>
      <p className="note">
        연습용 계정: owner101 / golmok!23 · <Link to="/stores/101/menu">손님 메뉴판</Link>
      </p>
    </>
  )
}
