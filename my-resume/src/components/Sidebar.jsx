export default function Sidebar() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-lg font-semibold border-b border-gray-600 pb-2 mb-3">Contact</h2>
        <p className="text-sm">📞 0332-3504791</p>
        <p className="text-sm">✉️ urmishzaman@gmail.com</p>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold border-b border-gray-600 pb-2 mb-3">Certifications</h2>
        <ul className="text-sm space-y-1">
          <li>• Introduction to Front-End Development </li>
          <li>• Programming with Javascript - Meta</li>
          <li>• React Basics - Meta</li>
        </ul>
      </div>

      <div>
        <h2 className="text-lg font-semibold border-b border-gray-600 pb-2 mb-3">Languages</h2>
        <ul className="text-sm space-y-1">
          <li>• English</li>
          <li>• Urdu</li>
        </ul>
      </div>
    </div>
  );
}
