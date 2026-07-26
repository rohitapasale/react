function Card({ data }) {
  return (
    <div className="card">
      <img
        className="img"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
          data.cloudinaryImageId
        }
        alt={data.name}
      />

      <h3>{data.name}</h3>

      <h4>{data.cuisines.join(", ")}</h4>

      <h4>{data.avgRating} ⭐</h4>

      <h4>{data.costForTwo}</h4>

      <h4>{data.sla.deliveryTime} mins</h4>
    </div>
  );
}

export default Card;