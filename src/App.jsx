import React, { useState} from 'react'
import Drop from './components/Drop'
import Uploads from './components/Uploads'
import Button from './components/Button'

const App = () => {
  // State for files and upload status
  const [files, setFiles] = useState([])
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  

  // Add files with validation
  const handleFiles = (newFiles) => {
    const validFiles = Array.from(newFiles).filter(file => {
      const isValidType = file.type === 'application/pdf' || file.type.includes('word')
      const isValidSize = file.size <= 1 * 1024 * 1024 * 1024 // 1GB
      return isValidType && isValidSize
    })
    
    setFiles(prev => [...prev, ...validFiles].slice(0, 5)) // Max 5 files
  }

  // Remove file
  const removeFile = (fileName) => {
    setFiles(prev => prev.filter(f => f.name !== fileName))
  }

  // Mock upload
  const handleUpload = async () => {
    if (files.length === 0) return
    
    setIsUploading(true)
    setUploadProgress(0) 

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          setFiles([]) // Clear after success
          setUploadProgress(0)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  return (
    <div className='min-h-screen bg-background flex items-center justify-center p-4 sm:p-6'>
      <section className="bg-white w-11/12 sm:w-4/5 md:w-2/4 lg:w-1/2 xl:w-[420px] p-4 sm:p-6 md:p-8 rounded-4xl flex flex-col items-center gap-2 sm:gap-3 md:gap-4 transition-shadow duration-300 hover:shadow-xl">
        <p className='text-sm sm:text-base font-semibold'>Upload Files</p>
        <Drop onFiles={handleFiles} />
        <Uploads files={files} onRemove={removeFile} />
        <Button 
          onUpload={handleUpload} 
          isUploading={isUploading}
          progress={uploadProgress}
          disabled={files.length === 0}
        />
      </section>
    </div>
  )
}

export default App
