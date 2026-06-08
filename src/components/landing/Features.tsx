import { Zap, NotepadText, RefreshCcw } from "lucide-react";
const Features = () => {
  return (
    <div id="features" className="max-w-[1200px] mx-auto min-h-[600px] flex">
      <div className="flex flex-col gap-15">
        <div className="flex flex-col gap-2">
          <h1 className="text-6xl">Features</h1>
          <p className="text-gray-500">
            Everything you need, nothing you don't.
          </p>
          <p className="text-gray-500">
            Notiq is built to be simple and fast. No clutter, no complexity.
          </p>
        </div>
        <div className="flex gap-6">
          <div className="bg-green-200 p-3 rounded-[12px] flex flex-col gap-2 transition duration-200 hover:-translate-y-1">
            <div className="bg-green-300/40 p-4 flex justify-center mx-auto rounded-[12px]">
              <h1 className="flex justify-center">
                <NotepadText />
              </h1>
            </div>

            <p className="text-2xl">Capture anything</p>
            <p className="text-gray-600">
              Quickly jot down tasks, ideas, and notes before they slip away.
            </p>
          </div>
          <div className="bg-blue-200 p-3 rounded-[12px] flex flex-col gap-2 transition duration-200 hover:-translate-y-1">
            <div className="bg-blue-300/40 p-4 flex justify-center mx-auto rounded-[12px]">
              <h1 className="flex justify-center">
                <Zap />
              </h1>
            </div>

            <p className="text-2xl">Stay organized</p>
            <p className="text-gray-600">
              Keep your tasks sorted by status — todo, in progress, and done.
            </p>
          </div>
          <div className="bg-pink-200 p-3 rounded-[12px] flex flex-col gap-2 transition duration-200 hover:-translate-y-1">
            <div className="bg-pink-300/40 p-4 flex justify-center mx-auto rounded-[12px]">
              <h1 className="flex justify-center">
                <RefreshCcw />
              </h1>
            </div>

            <p className="text-2xl">Always in sync</p>
            <p className="text-gray-600">
              Your tasks update in real time across all your devices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
