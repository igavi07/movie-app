import BackNavigation from "./BackNavigation";

const About = () => {
  document.title= "About | MovieDB"
    return (
      <div className="min-h-screen bg-[#1C1C25] text-white px-6 py-8">
        <div className="max-w-4xl mx-auto">
            <BackNavigation />
          <h1 className="text-3xl font-bold mb-6 text-[#6C5DD3]">About Movie DB</h1>
          <div className="space-y-6">
            <p className="text-gray-300">
              Welcome to Movie DB, your ultimate destination for tracking and discovering movies and TV shows. Our platform provides a comprehensive database of entertainment content, making it easy for you to explore and keep track of your favorite media.
            </p>
            <div className="bg-[#28282F] rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-[#6C5DD3]">Our Features</h2>
              <ul className="space-y-3 text-gray-300">
                <li>• Extensive movie and TV show database</li>
                <li>• Real-time trending content updates</li>
                <li>• Personalized watchlists</li>
                <li>• Detailed information about cast and crew</li>
                <li>• User ratings and reviews</li>
              </ul>
            </div>
            <p className="text-gray-300">
              Whether you're a casual viewer or a dedicated cinephile, Movie DB is designed to enhance your entertainment experience with our user-friendly interface and comprehensive features.
            </p>
          </div>
        </div>
      </div>
    )
  }

  export default About;
  