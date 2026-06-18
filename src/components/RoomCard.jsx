import { Link } from "react-router-dom";

function RoomCard({
  roomName,
  price,
  type,
  image,
  id
}) {
  return (
    <div className="room-card">

      <img src={image} alt={roomName} />

      <h3>{roomName}</h3>

      <p>Type: {type}</p>

      <p>₹{price}/Night</p>

      <Link to={`/room/${id}`}>
        <button>View Details</button>
      </Link>

    </div>
  );
}

export default RoomCard;
