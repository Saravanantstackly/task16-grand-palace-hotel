import { useState } from "react";

function Staff() {

  const [staffList, setStaffList] = useState([
    {
      id: 1,
      name: "Saravanan",
      role: "Manager"
    },
    {
      id: 2,
      name: "Madhumitha",
      role: "Receptionist"
    }
  ]);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const addStaff = () => {

    if (!name || !role) return;

    const newStaff = {
      id: Date.now(),
      name,
      role
    };

    setStaffList([...staffList, newStaff]);

    setName("");
    setRole("");
  };

  const deleteStaff = (id) => {
    setStaffList(
      staffList.filter(
        (staff) => staff.id !== id
      )
    );
  };

  return (
    <div className="page">

      <h1>Hotel Staff Management</h1>

      <div className="staff-form">

        <input
          type="text"
          placeholder="Staff Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) =>
            setRole(e.target.value)
          }
        />

        <button onClick={addStaff}>
          Add Staff
        </button>

      </div>

      <table className="staff-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {staffList.map((staff) => (

            <tr key={staff.id}>

              <td>{staff.name}</td>

              <td>{staff.role}</td>

              <td>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteStaff(staff.id)
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Staff;