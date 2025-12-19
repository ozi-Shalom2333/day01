import { File, Trash2 } from 'lucide-react'

const getFileColor = (fileName) => {
  if (fileName.toLowerCase().endsWith('.pdf')) return '#FC4D52'
  if (fileName.toLowerCase().includes('word')) return '#2A84DA'
  return '#10B981'
}

const formatSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

const Uploads = ({ files, onRemove }) => {
  if (files.length === 0) return null

  return (
    <section className="w-full flex flex-col gap-3">
      {files.map((file, index) => (
        <div 
          key={file.name + index}
          tabIndex={0} 
          className="border border-gray-200 p-3 sm:p-4 rounded-xl flex justify-between items-center transition duration-200 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        >
          <div className="flex items-center gap-3">
            <File 
              fill={getFileColor(file.name)} 
              strokeWidth={0} 
              size={20} 
            />
            <div>
              <p className="text-sm font-medium truncate max-w-[200px]">{file.name}</p>
              <p className="text-xs text-gray-400">{formatSize(file.size)}</p>
            </div>
          </div>
          <Trash2 
            size={20} 
            className="text-gray-400 cursor-pointer transition duration-200 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
            onClick={() => onRemove(file.name)}
          />
        </div>
      ))}
    </section>
  )
}

export default Uploads
