import React from 'react'
import Drop from './components/Drop'
import Uploads from './components/Uploads'
import Button from './components/Button'

const App = () => {
  return (
    <div className='min-h-screen bg-background flex items-center justify-center p-4 sm:p-6'>
    <section className="bg-white  w-11/12 sm:w-4/5 md:w-2/4 lg:w-1/2 xl:w-[420px] p-4 sm:p-6 md:p-8 rounded-4xl flex flex-col items-center gap-2 sm:gap-3 md:gap-4 transition-shadow duration-300 hover:shadow-xl">
          <p className='text-sm sm:text-base font-semibold'>Upload Files</p>
          <Drop/>
          <Uploads/>
          <Button/>
      </section>
    </div>
  )
}

export default App
