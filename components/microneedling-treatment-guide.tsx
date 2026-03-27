"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, ChevronLeft, ChevronRight, Clock, CheckCircle, ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface TreatmentStep {
  id: number
  title: string
  duration: string
  image: string
  video?: string
  description: string
  benefits: string[]
}

const treatmentSteps: TreatmentStep[] = [
  {
    id: 1,
    title: "Draw the center line",
    duration: "2 min",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-6HwOY0xOEB1qlSuSqoVWTpKuw4fGAX.jpeg",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-6HwOY0xOEB1qlSuSqoVWTpKuw4fGAX.jpeg",
    description:
      "Begin by drawing the central vertical line (M) that divides the face into two equal halves. Use a taut thread from the middle of the forehead to the chin to ensure perfect symmetry. This foundational line is the basis of the entire proportional mapping system.",
    benefits: ["Central symmetry", "Reference baseline", "Facial balance"],
  },
  {
    id: 2,
    title: "Establish parallel vertical lines",
    duration: "2 min",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-1sdGEGyjfRUCRFMhKk67o1fvLGiZnc.jpeg",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-1sdGEGyjfRUCRFMhKk67o1fvLGiZnc.jpeg",
    description:
      "Draw the parallel vertical lines on each side of the center line. These lines define the eyebrow width and treatment zones. Use a taut thread to maintain perfectly straight and parallel lines, ensuring precise bilateral symmetry.",
    benefits: ["Defined width", "Perfect parallelism", "Delineated zones"],
  },
  {
    id: 3,
    title: "Add reference diagonals",
    duration: "2 min",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-aagDa2NQsxjSjxK45BbwSNcXI3PJXj.jpeg",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-aagDa2NQsxjSjxK45BbwSNcXI3PJXj.jpeg",
    description:
      "Draw the first diagonal lines from the nose wing to the facial reference points. These diagonals establish the golden proportions and determine the key eyebrow points: start, arch, and end. The thread allows precise tracing of these critical angles.",
    benefits: ["Golden proportions", "Defined key points", "Precise angles"],
  },
  {
    id: 4,
    title: "Define the horizontal line",
    duration: "2 min",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-j7L1hOLmIzUwCxO8122tOUBxB3iz01.jpeg",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-j7L1hOLmIzUwCxO8122tOUBxB3iz01.jpeg",
    description:
      "Establish the horizontal line that crosses the eyebrows to define their height and alignment. This line ensures that both eyebrows are at the same height and follow the natural curvature of the forehead. Use the thread held horizontally for maximum precision.",
    benefits: ["Uniform height", "Perfect alignment", "Natural curvature"],
  },
  {
    id: 5,
    title: "Draw the upper diagonals",
    duration: "2 min",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-ZH7YynXvjvC8GbAJ5OG4ePVSIalPwX.jpeg",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-ZH7YynXvjvC8GbAJ5OG4ePVSIalPwX.jpeg",
    description:
      "Add the upper diagonal lines that extend from the forehead toward the temples. These lines refine the arch shape and define the transition between the start and the apex of the eyebrow. The thread allows you to create harmonious and symmetrical curves.",
    benefits: ["Refined arch", "Smooth transition", "Harmonious curves"],
  },
  {
    id: 6,
    title: "Complete the mapping grid",
    duration: "3 min",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-vOJyhQKDHRzEqzmxbOhuMSTktcvTKU.jpeg",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-vOJyhQKDHRzEqzmxbOhuMSTktcvTKU.jpeg",
    description:
      "Complete the grid system by adding all remaining reference lines. This full grid creates a network of landmarks that guides the final mapping. Each intersection represents a precise measurement point to ensure ideal symmetry and proportions.",
    benefits: ["Complete grid", "Multiple reference points", "Maximum precision"],
  },
  {
    id: 7,
    title: "Measure and verify",
    duration: "3 min",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-SE5IrpjtGIMcZbeawtqR4vnmonw0nA.jpeg",
    video: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-SE5IrpjtGIMcZbeawtqR4vnmonw0nA.jpeg",
    description:
      "Use the thread and measurement tools to verify all proportions and symmetry of the mapping. Adjust as needed to ensure all measurements respect the golden proportions and the unique facial morphology. This verification step is crucial before the final mapping.",
    benefits: ["Complete verification", "Precise adjustments", "Guaranteed quality"],
  },
  {
    id: 8,
    title: "Overall mapping diagram",
    duration: "1 min",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shema%20globale%20du%20tracage-HIJBCoQ5b2XF9EcAXQ0eRiaYkvNcaW.png",
    description:
      "Refer to this comprehensive overall diagram to guide your mapping. Use this illustration as a constant reference during your work: it synthesizes the entire mapping system with all construction lines, golden proportions, and key measurement points. Consult this visual guide to verify your measurements and ensure symmetrical and harmonious results at every step.",
    benefits: ["Complete reference", "Professional mapping system", "Permanent visual guide"],
  },
  {
    id: 9,
    title: "Cleanup the mapping",
    duration: "2 min",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/shema%20globale%20du%20tracage-HIJBCoQ5b2XF9EcAXQ0eRiaYkvNcaW.png",
    video: "/cleaning-animation.mp4",
    description:
      "Gently clean the excess construction lines while preserving the main lines of the final design. This step clarifies the design and prepares the area for the microneedling treatment. Careful cleanup ensures a clean and professional result.",
    benefits: ["Clarified design", "Clean layout", "Optimal preparation"],
  },
]

export default function MicroneedlingTreatmentGuide() {
  const [currentStep, setCurrentStep] = useState(0)
  const [showMobileDetails, setShowMobileDetails] = useState(false)
  const [zoomedImage, setZoomedImage] = useState<string | null>(null)
  const [gifKey, setGifKey] = useState(0)
  const handleReset = () => {
    setCurrentStep(0)
    setShowMobileDetails(false)
    setZoomedImage(null)
  }

  const handleStepClick = (stepIndex: number) => {
    setCurrentStep(stepIndex)
    setShowMobileDetails(false)
    setZoomedImage(null)
    // Force GIF restart when clicking on step 9
    if (stepIndex === 8) { // Step 9 (0-indexed)
      setGifKey(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      setShowMobileDetails(false)
      setZoomedImage(null)
    }
  }

  const handleNext = () => {
    if (currentStep < treatmentSteps.length - 1) {
      const nextStep = currentStep + 1
      setCurrentStep(nextStep)
      setShowMobileDetails(false)
      setZoomedImage(null)
      // Force GIF restart when reaching step 9
      if (nextStep === 8) { // Next step will be 9 (0-indexed)
        setGifKey(prev => prev + 1)
      }
    }
  }

  const handleImageZoom = (imageSrc: string) => {
    setZoomedImage(imageSrc)
  }

  const closeZoom = () => {
    setZoomedImage(null)
  }

  const currentStepData = treatmentSteps[currentStep]

  // Preload Vimeo embed when approaching step 9
  useEffect(() => {
    if (currentStep === 7) { // One step before step 9
      const iframe = document.createElement('iframe')
      iframe.src = 'https://player.vimeo.com/video/1134362962?autoplay=1&loop=1&muted=1&background=1&byline=0&title=0&portrait=0&controls=0'
      iframe.style.display = 'none'
      document.body.appendChild(iframe)

      setTimeout(() => {
        document.body.removeChild(iframe)
      }, 100)
    }
  }, [currentStep])

  return (
    <div className="w-full max-w-7xl mx-auto p-2 md:p-4">
      {/* Theater Mode - Unobstructed Design */}
      <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Top Bar - Guide Title */}
        <div className="bg-gradient-to-r from-blue-50 to-violet-50 p-4 border-b border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <div className="flex flex-wrap gap-2 sm:gap-4 items-center">
              <h1 className="text-xl sm:text-2xl font-bold font-saeada text-gray-800">
                Proportional Eyebrow Mapping
              </h1>
              <p className="text-sm font-quicksand text-gray-600 max-w-2xl">
                Proportional mapping uses the rules of facial geometry and golden proportions to create
                perfectly symmetrical eyebrows. This professional technique ensures harmonious
                and lasting results, tailored to each individual face shape.
              </p>
            </div>
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="text-xl sm:text-2xl font-bold font-saeada text-gray-800">{currentStep + 1}/9</span>
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 sm:px-4 sm:py-2 rounded-full">
                <Clock size={14} className="sm:w-4 sm:h-4" />
                <span className="text-sm sm:text-base font-semibold font-quicksand text-gray-700">19min</span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-quicksand text-gray-600">Mapping progress</span>
              <span className="text-sm font-bold font-quicksand text-gray-800">
                {Math.round(((currentStep + 1) / treatmentSteps.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#000435] to-[#CF9FFF] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / treatmentSteps.length) * 100}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </div>
          </div>
        </div>

        {/* Navigation Controls - Above content for better UX */}
        <div className="px-2 md:px-4 py-3 bg-gradient-to-r from-blue-50 to-violet-50 border-b border-gray-100">
          {/* Top Row - Navigation Buttons */}
          <div className="flex justify-center items-center mb-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <Button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                variant="outline"
                size="default"
                className="px-3 py-2 sm:px-4 sm:py-3 bg-[#000435] bg-gradient-to-r from-[#000435] to-[#CF9FFF] text-white border-none hover:from-[#000435]/90 hover:to-[#CF9FFF]/90 disabled:opacity-50 disabled:cursor-not-allowed font-quicksand text-sm sm:text-base shadow-lg disabled:opacity-30"
              >
                <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
              </Button>

              <span className="text-sm font-semibold font-saeada text-gray-700 px-2 hidden sm:block">
                Step {currentStep + 1} of {treatmentSteps.length}
              </span>

              <Button
                onClick={handleNext}
                disabled={currentStep === treatmentSteps.length - 1}
                variant="outline"
                size="default"
                className="px-3 py-2 sm:px-4 sm:py-3 bg-[#000435] bg-gradient-to-r from-[#000435] to-[#CF9FFF] text-white border-none hover:from-[#000435]/90 hover:to-[#CF9FFF]/90 disabled:opacity-50 disabled:cursor-not-allowed font-quicksand text-sm sm:text-base shadow-lg disabled:opacity-30"
              >
                <ChevronRight size={18} className="sm:w-5 sm:h-5" />
              </Button>

              <Button
                onClick={handleReset}
                variant="outline"
                size="default"
                className="px-3 py-2 sm:px-4 sm:py-3 bg-white border-gray-300 hover:bg-gray-50 font-quicksand text-sm sm:text-base shadow-md"
              >
                <RotateCcw size={16} className="sm:w-4 sm:h-4" />
              </Button>
            </div>
          </div>

          {/* Bottom Row - Step Indicators */}
          <div className="flex justify-center">
            <div className="flex gap-1 md:gap-2 flex-wrap justify-center max-w-full">
              {treatmentSteps.map((step, index) => (
                <motion.button
                  key={step.id}
                  onClick={() => handleStepClick(index)}
                  className={`relative w-6 h-6 md:w-7 md:h-7 rounded-full transition-all duration-300 flex items-center justify-center text-xs font-bold font-quicksand flex-shrink-0 ${
                    index === currentStep
                      ? "bg-[#000435] bg-gradient-to-r from-[#000435] to-[#CF9FFF] text-white shadow-xl scale-110"
                      : index < currentStep
                        ? "bg-green-400 text-white shadow-lg"
                        : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                  }`}
                  whileHover={{ scale: index === currentStep ? 1.1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-xs">{index + 1}</span>

                  {/* Checkmark for Completed Steps */}
                  {index < currentStep && (
                    <motion.div
                      className="absolute -top-1 -right-1 bg-green-600 rounded-full p-0.5 z-20 shadow-lg"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <CheckCircle size={6} className="w-2 h-2 text-white" />
                    </motion.div>
                  )}

                  {/* Current Step Indicator */}
                  {index === currentStep && (
                    <motion.div
                      className="absolute -top-1 -right-1 bg-white rounded-full p-0.5 z-20 shadow-lg"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      <div className="w-1 h-1 bg-gradient-to-r from-[#000435] to-[#CF9FFF] rounded-full animate-pulse" />
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area - Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-2 md:p-4">
          {/* Left Side - Step Title (Hidden on mobile, visible on md and up) */}
          <div className="md:col-span-3 hidden md:flex flex-col justify-center">
            <motion.div
              key={`title-${currentStep}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-4 md:p-6 shadow-lg mb-4 md:mb-0"
            >
              <h2 className="text-2xl md:text-3xl font-bold font-saeada text-gray-800 mb-2 md:mb-3 text-center md:text-left">
                {currentStepData.title}
              </h2>
              <div className="flex justify-center md:justify-start mb-3">
                <span className="inline-block px-3 py-1 md:px-4 md:py-2 bg-[#000435] bg-gradient-to-r from-[#000435] to-[#CF9FFF] text-white rounded-full text-sm md:text-base font-bold font-quicksand">
                  {currentStepData.duration}
                </span>
              </div>
              <p className="text-sm md:text-base font-quicksand text-gray-600 leading-relaxed text-center md:text-left">
                {currentStepData.description}
              </p>
            </motion.div>
          </div>

          {/* Center - Main Illustration (Order changed for mobile) */}
          <div className="md:col-span-9 order-first md:order-none">
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStepData.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-full h-80 sm:h-96 md:h-[36rem] bg-gradient-to-br from-blue-50 to-violet-50 rounded-2xl overflow-hidden shadow-lg"
                >
                  {currentStepData.id === 9 ? (
                    <iframe
                      key="step9-video"
                      src="https://player.vimeo.com/video/1134362962?autoplay=1&loop=1&muted=1&background=1&byline=0&title=0&portrait=0&controls=0"
                      className="w-full h-full"
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        pointerEvents: 'none'
                      }}
                      loading="eager"
                    />
                  ) : (
                    <div
                      className="w-full h-full cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => handleImageZoom(currentStepData.image)}
                    >
                      <Image
                        src={currentStepData.image || "/placeholder.svg"}
                        alt={currentStepData.title}
                        fill
                        style={{ objectFit: "contain" }}
                        priority
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile-only collapsible section */}
        <div className="md:hidden bg-white mx-2 mb-2 rounded-2xl shadow-lg overflow-hidden">
          <div className="p-4">
            {/* Step title and duration */}
            <div className="text-center mb-3">
              <h2 className="text-xl font-bold font-saeada text-gray-800 mb-2">{currentStepData.title}</h2>
              <span className="inline-block px-4 py-2 bg-[#000435] bg-gradient-to-r from-[#000435] to-[#CF9FFF] text-white rounded-full text-sm font-bold font-quicksand">
                {currentStepData.duration}
              </span>
            </div>

            {/* Collapsible details */}
            <div className="border-t border-gray-100 pt-3">
              <button
                onClick={() => setShowMobileDetails(!showMobileDetails)}
                className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold font-quicksand text-gray-700">View details</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-500 transition-transform ${showMobileDetails ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {showMobileDetails && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-3 space-y-4">
                      <div>
                        <h4 className="font-semibold font-saeada text-gray-800 mb-2">Reference illustration</h4>
                        <div
                          className="relative w-full h-64 bg-gray-50 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() => handleImageZoom(currentStepData.image)}
                        >
                          <Image
                            src={currentStepData.image || "/placeholder.svg"}
                            alt={`${currentStepData.title} illustration`}
                            fill
                            style={{ objectFit: "contain" }}
                          />
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <h4 className="font-semibold font-saeada text-gray-800 mb-2">Description</h4>
                        <p className="text-sm font-quicksand text-gray-600 leading-relaxed">
                          {currentStepData.description}
                        </p>
                      </div>

                      {/* Benefits */}
                      <div>
                        <h4 className="font-semibold font-saeada text-gray-800 mb-2">Benefits</h4>
                        <div className="space-y-2">
                          {currentStepData.benefits.map((benefit, index) => (
                            <div
                              key={index}
                              className="px-3 py-2 bg-violet-100 text-blue-900 rounded-full text-sm font-semibold font-quicksand text-center"
                            >
                              {benefit}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Zoom Modal */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeZoom}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh] w-full h-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeZoom}
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
              >
                <X size={24} className="text-gray-700" />
              </button>
              <div className="w-full h-full p-4">
                <Image
                  src={zoomedImage || "/placeholder.svg"}
                  alt="Zoomed illustration"
                  fill
                  style={{ objectFit: "contain" }}
                  className="rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
