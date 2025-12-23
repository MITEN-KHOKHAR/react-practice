import { useRef } from "react";

export default function FormRefExample() {


  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;

    // Reset background to white every submit check
    nameRef.current.style.backgroundColor = "white";
    emailRef.current.style.backgroundColor = "white";

    // Check empty name
    if (nameRef.current.value.trim() === "") {
      nameRef.current.style.backgroundColor = "red";
      valid = false;
    }

    // Check empty email
    if (emailRef.current.value.trim() === "") {
      emailRef.current.style.backgroundColor = "red";
      valid = false;
    }

    if (!valid) {
      alert("Please fill all fields!");
      return;
    }

    // If valid → show success
    alert("Form submitted successfully!");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", width: "250px", gap: "10px" }}>

      <input
        type="text"
        placeholder="Enter name"
        ref={nameRef}
      />

      <input
        type="email"
        placeholder="Enter email"
        ref={emailRef}
      />

      <button type="submit">Submit</button>
    </form>
  );
}