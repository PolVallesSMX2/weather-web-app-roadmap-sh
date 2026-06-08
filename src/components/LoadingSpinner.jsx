// import { motion } from "motion/react"
import { motion } from "framer-motion"

function LoadingSpinner () {
    
    return (
        <>
        <div className="loading-screen backdrop-blur-xs w-dvw h-dvh fixed flex flex-col justify-center items-center">
            <motion.div
                className="w-[50px] h-[50px] rounded-full border-4 border-solid border-gray-200 border-t-blue-400 [will-change:transform]"
                animate={{ rotate: 360 }} // En Framer Motion es mejor usar 'rotate' en lugar de 'transform' directo
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />    
        </div>
        </>
    )
}

export default LoadingSpinner