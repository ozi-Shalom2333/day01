const Drop = () => {
  return (
    <div tabIndex={0} className="w-full bg-drop flex flex-col items-center justify-center rounded-2xl py-6 sm:py-8 text-center cursor-pointer transition duration-300 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2">
      <p className="text-sm font-medium">
        Drop file here or <span className="font-semibold">browse</span>
      </p>
      <p className="text-xs text-gray-500 mt-1">
        PDF, WORD up to 1GB
      </p>
    </div>
  )
}

export default Drop
