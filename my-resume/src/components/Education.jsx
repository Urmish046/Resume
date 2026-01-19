export default function Education() {
  const educationData = [
    {
      degree: "Bachelor of Science in Computer Science",
      university: "COMSATS University Islamabad",
      date: "2024 - 2028"
    }
  ];

  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold border-b-2 border-gray-300 pb-2 mb-4">Education</h2>
      <div className="space-y-4">
        {educationData.map((edu, idx) => (
          <div key={idx} className="border-l-2 border-blue-600 pl-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-semibold">{edu.degree}</h3>
                <p className="text-sm text-gray-600">{edu.university}</p>
              </div>
              <span className="text-sm text-gray-500">{edu.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
