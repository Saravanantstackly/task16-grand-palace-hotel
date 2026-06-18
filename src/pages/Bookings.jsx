import { useReducer, useState } from "react";
import {
  bookingReducer,
  initialState
} from "../reducers/BookingReducer";

function Bookings() {

  const [state, dispatch] =
    useReducer(
      bookingReducer,
      initialState
    );

  const [message, setMessage] =
    useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !state.name ||
      !state.email ||
      !state.roomType
    ) {
      setMessage(
        "Please fill all fields"
      );
      return;
    }

    setMessage(
      "Booking Submitted Successfully!"
    );

    dispatch({
      type: "RESET"
    });
  };

  return (
    <div className="booking-container">

      <h1>Room Booking</h1>

      <form
        className="booking-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          placeholder="Enter Name"
          value={state.name}
          onChange={(e) =>
            dispatch({
              type: "SET_NAME",
              payload: e.target.value
            })
          }
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={state.email}
          onChange={(e) =>
            dispatch({
              type: "SET_EMAIL",
              payload: e.target.value
            })
          }
        />

        <select
          value={state.roomType}
          onChange={(e) =>
            dispatch({
              type: "SET_ROOM",
              payload: e.target.value
            })
          }
        >

          <option value="">
            Select Room
          </option>

          <option>
            Deluxe Room
          </option>

          <option>
            Luxury Suite
          </option>

          <option>
            Family Room
          </option>

        </select>

        <button type="submit">
          Book Now
        </button>

      </form>

      {message && (
        <h3>{message}</h3>
      )}

    </div>
  );
}

export default Bookings;