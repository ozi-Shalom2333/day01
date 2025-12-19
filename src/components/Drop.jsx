import { File } from 'lucide-react'

const Drop = ({ onFiles }) => {
  const handleDrop = (e) => {
    e.preventDefault()
    onFiles(e.dataTransfer.files)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleClick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.multiple = true
    input.accept = '.pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    input.onchange = (e) => onFiles(e.target.files)
    input.click()
  }

  return (
    <div 
      tabIndex={0} 
      className="w-full bg-drop flex flex-col items-center justify-center rounded-2xl py-6 sm:py-8 text-center cursor-pointer transition duration-300 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={handleClick}
    >
      <File size={24} className="text-gray-400 mb-2" />
      <p className="text-sm font-medium">
        Drop file here or <span className="font-semibold">browse</span>
      </p>
      <p className="text-xs text-gray-500 mt-1">
        PDF, WORD up to 1GB (Max 5 files)
      </p>
    </div>
  )
}

export default Drop
