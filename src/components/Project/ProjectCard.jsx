import React from 'react'

const ProjectCard = (props) => {
    return (
        <>
            <div className='flex-1 group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden'>
                <img className='h-full w-full object-cover' src={props.image1} alt="" />
                <div className='opacity-0 transition-opacity group-hover:opacity-100 absolute inset-0 flex items-center justify-center bg-black/15'>
                    <h2 className='uppercase lg:text-6xl text-2xl font-[font1] border-4 pt-4 px-6 text-white border-white rounded-full'>Vior le projet</h2>
                </div>
            </div>
            <div className='flex-1 group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden'>
                <img className='h-full w-full object-cover' src={props.image2} alt="" />
                <div className='opacity-0 transition-opacity group-hover:opacity-100 absolute inset-0 flex items-center justify-center bg-black/15'>
                    <h2 className='uppercase lg:text-6xl text-2xl font-[font1] border-4 pt-4 px-6 text-white border-white rounded-full'>Vior le projet</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCard