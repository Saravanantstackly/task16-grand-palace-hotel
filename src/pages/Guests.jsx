import { useSearchParams } from "react-router-dom";

function Guests() {

  const [searchParams, setSearchParams] =
    useSearchParams();

  const page =
    Number(searchParams.get("page")) || 1;

  const guests = [
    "Saravanan",
    "Madhumitha",
    "Surya",
    "Ramesh",
    "Joseph Vijay",
    "Priya",
    "Karthik",
    "Divya",
    "Arun Kumar",
    "Sneha",
    "Ajith",
    "Nandhini",
    "Rahul",
    "Keerthi",
    "Vignesh"
  ];

  const perPage = 5;

  const start =
    (page - 1) * perPage;

  const currentGuests =
    guests.slice(
      start,
      start + perPage
    );

  return (
    <div className="page">

      <h1>Guest List</h1>

      <div className="guest-box">

        {currentGuests.map((guest, index) => (
          <p key={index}>
            {guest}
          </p>
        ))}

      </div>

      <div className="pagination">

        <button
          disabled={page === 1}
          onClick={() =>
            setSearchParams({
              page: page - 1
            })
          }
        >
          Previous
        </button>

        <span>
          Page {page}
        </span>

        <button
          disabled={
            page >=
            Math.ceil(
              guests.length / perPage
            )
          }
          onClick={() =>
            setSearchParams({
              page: page + 1
            })
          }
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default Guests;