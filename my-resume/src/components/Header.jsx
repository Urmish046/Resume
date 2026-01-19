import profilePic from "../assets/profile.png"; 

export default function Header() {
  return (
    <div className="text-center mb-8">
      <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-white">
        <img
          src={profilePic}
          alt="Urmish"
          className="w-full h-full object-cover"
        />
      </div>
      <h1 className="text-2xl font-bold mt-4">Urmish</h1>
      <p className="text-sm text-gray-300">Frontend Developer</p>
    </div>
  );
}
