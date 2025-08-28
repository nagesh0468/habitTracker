import React from "react";

const hobbies = [
  { id: 1, name: "Photography", desc: "Capture beautiful moments." },
  { id: 2, name: "Cooking", desc: "Experiment with recipes." },
  { id: 3, name: "Gardening", desc: "Grow your own plants." },
  { id: 4, name: "Traveling", desc: "Explore new places." },
  { id: 5, name: "Reading", desc: "Dive into great stories." },
];

function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {hobbies.map((hobby, index) => (
        <div
          key={hobby.id}
          className={`rounded-xl p-6 shadow-lg text-white cursor-pointer transform hover:scale-105 transition duration-300
            ${index % 2 === 0 ? "bg-gradient-to-r from-indigo-500 to-purple-500" : "bg-gradient-to-r from-pink-500 to-orange-500"}
          `}
        >
          <h2 className="text-xl font-bold mb-2">{hobby.name}</h2>
          <p className="text-sm">{hobby.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;
