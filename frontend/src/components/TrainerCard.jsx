function TrainerCard({ name, specialization, available }) {
  const availabilityText = {
    true: "Available",
    false: "Fully Booked",
  };

  return (
    <div
      className={
        available ? "trainer-card available" : "trainer-card booked"
      }
    >
      <h3>{name}</h3>

      <p>Specialization: {specialization}</p>

      <p>
        Availability:{" "}
        <span className={available ? "available-text" : "booked-text"}>
          {availabilityText[available]}
        </span>
      </p>
    </div>
  );
}

export default TrainerCard;
