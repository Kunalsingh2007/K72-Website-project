import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { useLocation } from 'react-router-dom'

const Stairs = (props) => {

    const currentPath = useLocation().pathname

    const stairParentRef = useRef(null)
    const pageRef = useRef(null)

    useGSAP(function () {
        const tl = gsap.timeline()
        tl.to(stairParentRef.current, {
            display: 'block',
        })
        tl.from('.stair', {
            height: 0,
            stagger: {
                amount: -0.2
            }
        })
        tl.to('.stair', {
            y: '100%',
            stagger: {
                amount: -0.25
            }
        })
        tl.to(stairParentRef.current, {
            display: 'none'
        })
        tl.to('.stair', {
            y: '0%',
        })

        gsap.from(pageRef.current, {
            opacity: 0,
            delay: 1.3,
            scale: 1.2,
            onComplete: function () {
                if (pageRef.current) {
                    pageRef.current.style.opacity = '1'
                    pageRef.current.style.transform = 'scale(1)'
                }
            }
        })
    }, [currentPath])


    return (
        <div>
            <div ref={stairParentRef} className='h-screen w-full fixed z-1 top-0'>
                <div className='h-full w-full flex'>
                    <div className='stair h-full flex-1 bg-black'></div>
                    <div className='stair h-full flex-1 bg-black'></div>
                    <div className='stair h-full flex-1 bg-black'></div>
                    <div className='stair h-full flex-1 bg-black'></div>
                    <div className='stair h-full flex-1 bg-black'></div>
                </div>
            </div>
            <div ref={pageRef}>
                {props.children}
            </div>
        </div>
    )
}

export default Stairs