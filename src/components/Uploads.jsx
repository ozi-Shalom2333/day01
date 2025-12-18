import { File, Trash2 } from 'lucide-react'

const Uploads = () => {
  return (
    <section className="w-full flex flex-col gap-3">
      
      <div tabIndex={0} className="border border-gray-200 p-3 sm:p-4 rounded-xl flex justify-between items-center transition duration-200 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2">
        <div className="flex items-center gap-3">
          <File fill="#FC4D52" strokeWidth={0} size={20} />
          <div>
            <p className="text-sm font-medium">3rd Quarter Plan.pdf</p>
            <p className="text-xs text-gray-400">16MB</p>
          </div>
        </div>
        <Trash2 size={20} className="text-gray-400 cursor-pointer transition duration-200 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2" tabIndex={0} />
      </div>

      <div tabIndex={0} className="border border-gray-200 p-3 sm:p-4 rounded-xl flex justify-between items-center transition duration-200 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2">
        <div className="flex items-center gap-3">
          <File fill="#3F9BF2" strokeWidth={0} size={20} />
          <div>
            <p className="text-sm font-medium">Meeting Note.word</p>
            <p className="text-xs text-gray-400">20MB</p>
          </div>
        </div>
        <Trash2 size={20} className=" text-gray-400 cursor-pointer transition duration-200 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2" tabIndex={0}/>
      </div>

    </section>
  )
}

export default Uploads
