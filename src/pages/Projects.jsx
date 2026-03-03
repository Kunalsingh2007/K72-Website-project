import { useGSAP } from '@gsap/react'
import ProjectCard from '../components/Project/ProjectCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'


const Projects = () => {

    const projects = [{
        image1: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
        image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
    }, {
        image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
        image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
    }, {
        image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
        image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
    }]


    gsap.registerPlugin(ScrollTrigger)

    useGSAP(function () {
        const heroes = gsap.utils.toArray('.hero')

        heroes.forEach((el) => {
            gsap.from(el, {
                height: '100px',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    end: 'top 10%',
                    scrub: 0.5,
                    invalidateOnRefresh: true
                }
            })
        })
    })

    return (
        <div className='lg:p-4 p-2 mb-[100vh]'>
            <div className=' pt-[45vh]'>
                <h2 className='font-[font2] lg:text-[9.5vw] text-7xl uppercase'>Projets</h2>
            </div>
            <div className='-lg:mt-20 lol'>
                {projects.map(function (elem, idx) {
                    return <div key={idx} className='hero w-full h-80 lg:h-[500px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-2'>
                        <ProjectCard image1={elem.image1} image2={elem.image2} />
                    </div>
                })}

            </div>
        </div>
    )
}

export default Projects