import React, { useReducer, useState } from "react";

// Initial state
const initialState = {
  collegeName: "",
  address: "",
  pinCode: "",
  city: "",
  state: "",
  country: ""
};

// Reducer function
function reducer(state, action) {
  switch (action.type) {
    case "collegeName":
      return { ...state, collegeName: action.payload };
    case "address":
      return { ...state, address: action.payload };
    case "pinCode":
      return { ...state, pinCode: action.payload };
    case "city":
      return { ...state, city: action.payload };
    case "state":
      return { ...state, state: action.payload };
    case "country":
      return { ...state, country: action.payload };
    case "reset":
      return initialState;
    default:
      throw new Error("Invalid action type");
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>College Form (useReducer)</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="College Name"
          value={state.collegeName}
          onChange={(e) =>
            dispatch({ type: "collegeName", payload: e.target.value })
          }
        />
        <br />
        <input
          type="text"
          placeholder="Address"
          value={state.address}
          onChange={(e) =>
            dispatch({ type: "address", payload: e.target.value })
          }
        />
        <br />
        <input
          type="number"
          placeholder="Pin Code"
          value={state.pinCode}
          onChange={(e) =>
            dispatch({ type: "pinCode", payload: e.target.value })
          }
        />
        <br />
        <input
          type="text"
          placeholder="City"
          value={state.city}
          onChange={(e) =>
            dispatch({ type: "city", payload: e.target.value })
          }
        />
        <br />
        <input
          type="text"
          placeholder="State"
          value={state.state}
          onChange={(e) =>
            dispatch({ type: "state", payload: e.target.value })
          }
        />
        <br />
        <input
          type="text"
          placeholder="Country"
          value={state.country}
          onChange={(e) =>
            dispatch({ type: "country", payload: e.target.value })
          }
        />
        <br />
        <button type="submit">Submit</button>
        <button
          type="button"
          onClick={() => {
            dispatch({ type: "reset" });
            setSubmitted(false);
          }}
        >
          Reset
        </button>
      </form>

      <div style={{ marginTop: "20px" }}>
        {!submitted ? (
          <div>No details found</div>
        ) : (
          <div>
            <div>College Name: {state.collegeName}</div>
            <div>Address: {state.address}</div>
            <div>Pin Code: {state.pinCode}</div>
            <div>City: {state.city}</div>
            <div>State: {state.state}</div>
            <div>Country: {state.country}</div>
          </div>
        )}
      </div>
    </div>
  );
}
