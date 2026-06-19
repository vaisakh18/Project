import './components-css/card.css'

export default function Card(props) {
  return (
    <div className="cardbox">
      <div className='image'>
        <img
          src="https://dellstatic.luroconnect.com/media/catalog/product/cache/74ae05ef3745aec30d7f5a287debd7f5/c/d/cda16250cto04rino-1.jpg"
          alt="product-img"
        />
      </div>
      
      
      <h2>{props.name}</h2>
      <p>{props.description}</p>
      <h3>₹{props.price}</h3>

      <button onClick={() => alert('hai')}>
        Buy Now
      </button>
    </div>
  );
}