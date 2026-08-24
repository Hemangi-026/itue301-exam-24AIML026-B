import TrainerCard from "../components/TrainerCard";

function ClassesPage() {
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

  return (
    <div>
      <h1>FitZone Classes</h1>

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
    </div>
  );
}

export default ClassesPage;
