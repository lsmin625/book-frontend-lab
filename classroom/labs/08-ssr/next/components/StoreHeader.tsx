// 손님 화면의 머리줄 - 가게 이름과 테이블 번호 (이 예제의 손님은 3번 테이블)
export default function StoreHeader({ name }: { name: string }) {
  return (
    <header className="header">
      <h1>{name}</h1>
      <span className="table">3번 테이블</span>
    </header>
  );
}
