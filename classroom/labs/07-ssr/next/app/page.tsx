export default function Home() {
  return (
    <>
      <header className="header">
        <h1>OnTables</h1>
      </header>
      <h2 className="section-title">가게</h2>
      <ul className="toc">
        <li><a href="/stores/101/menu">골목분식 메뉴판</a> - /stores/101/menu</li>
        <li><a href="/stores/102/menu">할매국밥 메뉴판</a> - /stores/102/menu</li>
      </ul>
    </>
  );
}
