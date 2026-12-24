import { Link } from 'react-router'

export default function NotFound() {
  return (
    <>
      <h1>없는 화면입니다</h1>
      <p className="note">
        <Link to="/stores/101/menu">골목분식 메뉴판으로</Link>
      </p>
    </>
  )
}
