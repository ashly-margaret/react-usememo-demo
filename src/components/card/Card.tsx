import "./Card.css";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number;
}
const Card = ({ product }: Product) => {
  return (
    <div className="plan">
      <div className="inner">
        <span className="pricing">
          <span>
            Rating <small>{product.rating}</small>
          </span>
        </span>
        <p className="title">{product.name}</p>
        <p className="info">{product.category}</p>

        <div className="action">
          <a className="button" href="#">
            AED :{product.price}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;
