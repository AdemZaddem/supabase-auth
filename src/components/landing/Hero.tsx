const Hero = () => {
  return (
    <div id="home" className="max-w-[1200px] mx-auto min-h-screen items-center flex">
      <div className="flex flex-col gap-6">
        <h1 className="text-6xl">Organize your thoughts, amplify your productivity.</h1>
        <p className="text-gray-500">Notiq helps you capture, organize, and manage your tasks in one beautiful place. Simple, fast, and always in sync.</p>
        <div className="flex gap-4">
            <button className="bg-blue-400 text-white rounded-[999px] py-1 px-3 cursor-pointer transition hover:bg-blue-400/90">Get Started</button>
            <button className="bg-blue-400/10 rounded-[999px] py-1 px-3 border border-blue-300 cursor-pointer transition hover:bg-blue-400/20">See how it works</button>
        </div>
      </div>
    </div>
  )
}

export default Hero