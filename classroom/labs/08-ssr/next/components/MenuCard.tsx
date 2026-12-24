import AddButton from "@/components/AddButton";
import { formatPrice, type ApiMenu } from "@/shared/api";

export default function MenuCard({ menu }: { menu: ApiMenu }) {
  return (
    <article className="card">
      <div className="info">
        <p className="name">{menu.name}</p>
        <p className="price">{menu.soldOut ? "품절" : formatPrice(menu.price)}</p>
      </div>
      {!menu.soldOut && <AddButton />}
    </article>
  );
}
