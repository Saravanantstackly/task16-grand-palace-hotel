import useFetch from "../hooks/useFetch";

function Reviews() {

  const { data, loading } =
    useFetch(
      "https://jsonplaceholder.typicode.com/users"
    );

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="page">

      <h1>Customer Reviews</h1>

      <div className="review-container">

        {data.slice(0, 6).map((user) => (

          <div
            className="review-card"
            key={user.id}
          >

            <h3>{user.name}</h3>

            <p>{user.email}</p>

            <p>{user.phone}</p>

            <p>{user.website}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Reviews;