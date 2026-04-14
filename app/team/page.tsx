"use client";

const team = [
  { name: "Founder", role: "CEO", img: "/images/user.png" },
  { name: "Developer", role: "Full Stack", img: "/images/user.png" },
];

export default function TeamPage() {
  return (
    <div className="p-10 space-y-6 max-w-4xl mx-auto">

      <h1 className="text-3xl font-bold">Our Team 👥</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {team.map((m, i) => (
          <div key={i} className="p-4 border rounded-xl text-center">
            <img src={m.img} className="w-20 h-20 mx-auto rounded-full" />
            <h2 className="font-semibold mt-2">{m.name}</h2>
            <p className="text-gray-500">{m.role}</p>
          </div>
        ))}
      </div>

    </div>
  );
}