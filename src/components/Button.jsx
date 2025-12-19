const Button = ({ onUpload, isUploading, progress, disabled }) => {
  return (
    <button 
      className={`w-full rounded-full py-2.5 sm:py-3 text-sm sm:text-base font-medium mt-2 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        disabled 
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
          : isUploading 
            ? 'bg-black text-white' 
            : 'bg-black text-white hover:bg-gray-900 active:scale-[0.98]'
      }`}
      onClick={onUpload}
      disabled={disabled || isUploading}
    >
      {isUploading ? (
        <div className="flex items-center justify-center gap-2">
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>{progress}%</span>
        </div>
      ) : (
        'Upload Files'
      )}
    </button>
  )
}

export default Button
