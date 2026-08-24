import { useState } from "react";
import TrainerCard from "../components/TrainerCard";

function ClassesPage() {
  const [selectedTrainer, setSelectedTrainer] = useState("");
  const [className, setClassName] = useState("");
  const [date, setDate] = useState("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");

  const trainers = [
    {
      id: 1,
      name: "Priya Shah",
      specialization: "Yoga",
      available: true,
    },
    {
      id: 2,
      name: "Rahul Patel",
      specialization: "Strength Training",
      available: false,
    },
    {
      id: 3,
      name: "Neha Mehta",
      specialization: "Cardio",
      available: true,
    },
    {
      id: 4,
      name: "Rahi Patel",
      specialization: "Yoga",
      available: false,
    },
  ];

  const handleBooking = (event) => {
    event.preventDefault();

    if (
      !selectedTrainer ||
      !className ||
      !date ||
      !selectedTimeSlot
    ) {
      setBookingMessage("Please fill in all booking details.");
      return;
    }

    setBookingMessage(
      `Class booked successfully with ${selectedTrainer} for ${className} on ${date} at ${selectedTimeSlot}.`
    );
  };

  return (
    <div>
      <h1>FitZone Classes</h1>

      {/* Trainer Cards */}
      <section>
        <h2>Our Trainers</h2>

        <div>
          {trainers.map((trainer) => (
            <TrainerCard
              key={trainer.id}
              name={trainer.name}
              specialization={trainer.specialization}
              available={trainer.available}
            />
          ))}
        </div>
      </section>

      <hr />

      {/* Booking Form */}
      <section>
        <h2>Book a Class</h2>

        <form onSubmit={handleBooking}>
          {/* Trainer */}
          <div>
            <label htmlFor="trainer">Trainer: </label>

            <select
              id="trainer"
              value={selectedTrainer}
              onChange={(event) =>
                setSelectedTrainer(event.target.value)
              }
            >
              <option value="">Select Trainer</option>

              {trainers.map((trainer) => (
                <option
                  key={trainer.id}
                  value={trainer.name}
                  disabled={!trainer.available}
                >
                  {trainer.name} -{" "}
                  {trainer.available
                    ? "Available"
                    : "Fully Booked"}
                </option>
              ))}
            </select>
          </div>

          <br />

          {/* Class Name */}
          <div>
            <label htmlFor="className">Class Name: </label>

            <input
              id="className"
              type="text"
              value={className}
              onChange={(event) =>
                setClassName(event.target.value)
              }
              placeholder="e.g. Yoga"
            />
          </div>

          <br />

          {/* Date */}
          <div>
            <label htmlFor="date">Date: </label>

            <input
              id="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>

          <br />

          {/* Time Slot */}
          <div>
            <label htmlFor="timeSlot">Time Slot: </label>

            <select
              id="timeSlot"
              value={selectedTimeSlot}
              onChange={(event) =>
                setSelectedTimeSlot(event.target.value)
              }
            >
              <option value="">Select Time Slot</option>
              <option value="09:00 AM">09:00 AM</option>
              <option value="11:00 AM">11:00 AM</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="05:00 PM">05:00 PM</option>
            </select>
          </div>

          <br />

          {/* Book Button */}
          <button type="submit">
            Book Class
          </button>
        </form>

        {/* Booking Message */}
        {bookingMessage && (
          <p className="booking-message">
            {bookingMessage}
          </p>
        )}
      </section>

      <hr />

      {/* Current Selection */}
      <section>
        <h2>Current Selection</h2>

        <p>
          <strong>Selected Trainer:</strong>{" "}
          {selectedTrainer || "None"}
        </p>

        <p>
          <strong>Class Name:</strong>{" "}
          {className || "None"}
        </p>

        <p>
          <strong>Date:</strong>{" "}
          {date || "None"}
        </p>

        <p>
          <strong>Time Slot:</strong>{" "}
          {selectedTimeSlot || "None"}
        </p>
      </section>
    </div>
  );
}

export default ClassesPage;
