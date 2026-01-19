export default function Experience() {
  const experienceData = [
    {
      title: "React.js Intern",
      company: "youngDevIntern",
      date: "2025",
      bullets: [
        "Worked with React and TailwindCSS",
        "Built small features and fixed bugs"
      ]
    }
  ];

  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold border-b-2 border-gray-300 pb-2 mb-4">Experience</h2>
      <div className="space-y-4">
        {experienceData.map((job, idx) => (
          <div key={idx} className="border-l-2 border-blue-600 pl-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-lg font-semibold">{job.title}</h3>
                <p className="text-sm text-gray-600">{job.company}</p>
              </div>
              <span className="text-sm text-gray-500">{job.date}</span>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {job.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
