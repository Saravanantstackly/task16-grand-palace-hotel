import RoomCard from "../components/RoomCard";

function Rooms() {

  const rooms = [
    {
      id: 1,
      roomName: "Deluxe Room",
      price: 4500,
      type: "AC",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945"
    },

    {
      id: 2,
      roomName: "Luxury Suite",
      price: 7000,
      type: "Premium",
      image:
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
    },

    {
      id: 3,
      roomName: "Family Room",
      price: 5500,
      type: "Family",
      image:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
    }
  ];

  return (
    <div className="page">

      <h1>Available Rooms</h1>

      <div className="room-container">

        {rooms.map((room) => (
  <RoomCard
    key={room.id}
    id={room.id}
    roomName={room.roomName}
    price={room.price}
    type={room.type}
    image={room.image}
  />
))}
      </div>

    </div>
  );
}

export default Rooms;