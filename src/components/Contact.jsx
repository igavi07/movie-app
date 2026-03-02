import BackNavigation from "./BackNavigation";

const Contact = () => {
  document.title= "Contact | MovieDB"
    return (
      <div className="min-h-screen bg-[#1C1C25] text-white px-6 py-8">
        <div className="max-w-2xl mx-auto">
            <BackNavigation />
          <h1 className="text-3xl font-bold mb-6 text-[#6C5DD3]">Contact Us</h1>
          <div className="bg-[#28282F] rounded-lg p-6">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-2 rounded-lg bg-[#1C1C25] border border-gray-700 focus:border-[#6C5DD3] focus:outline-none text-white"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 rounded-lg bg-[#1C1C25] border border-gray-700 focus:border-[#6C5DD3] focus:outline-none text-white"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  placeholder="Your message"
                  rows={6}
                  className="w-full px-4 py-2 rounded-lg bg-[#1C1C25] border border-gray-700 focus:border-[#6C5DD3] focus:outline-none text-white resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-[#6C5DD3] hover:bg-[#5B4EC8] text-white py-2 px-4 rounded-lg transition-colors duration-200"
              >
                Send Message
              </button>
            </form>
          </div>
          <div className="mt-8 text-gray-300 text-center">
            <p>You can also reach us at:</p>
            <p className="text-[#6C5DD3]">support@moviedb.com</p>
          </div>
        </div>
      </div>
    )
  }

  export default Contact;
  
  