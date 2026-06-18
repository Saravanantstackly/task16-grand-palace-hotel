import { useParams } from "react-router-dom";

function RoomDetails() {

  const { id } = useParams();

  return (
    <div className="details-box">

      <h1>Grand Palace Hotel</h1>

      <h2>Room ID : {id}</h2>

      <p>Room Type : Deluxe Suite</p>

      <p>Price : ₹4500/Night</p>

      <p>Free WiFi Available</p>

      <p>24/7 Room Service</p>

      <p>Swimming Pool Access</p>

    </div>
  );
}

export default RoomDetails;