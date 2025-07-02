import React, { useEffect, useRef } from 'react'
import Matter from 'matter-js'
import arrow from '../assets/arrow-right.png'

// Helper function to create walls
const makeWalls = (containerBounds: DOMRect, world: Matter.World) => {
  const { width, height } = containerBounds
  const thickness = 50

  const walls = [
    // Bottom wall
    Matter.Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, { 
      isStatic: true,
      render: { visible: false }
    }),
    // Left wall  
    Matter.Bodies.rectangle(-thickness / 2, height / 2, thickness, height, { 
      isStatic: true,
      render: { visible: false }
    }),
    // Right wall
    Matter.Bodies.rectangle(width + thickness / 2, height / 2, thickness, height, { 
      isStatic: true,
      render: { visible: false }
    }),
    // Top wall (optional - can be removed to let items fall from top)
    Matter.Bodies.rectangle(width / 2, -thickness / 2, width, thickness, { 
      isStatic: true,
      render: { visible: false }
    })
  ]

  Matter.Composite.add(world, walls)
  return walls
}

// Helper function to create physics bodies from DOM elements
const makeBodies = (container: HTMLElement, world: Matter.World, elements: HTMLCollection) => {
  const bodies: Matter.Body[] = []
  const containerRect = container.getBoundingClientRect()

  for (let i = 0; i < elements.length; i++) {
    const element = elements[i] as HTMLElement
    const rect = element.getBoundingClientRect()
    
    // Generate random position within container bounds
    const padding = 50 // Keep some padding from edges
    const randomX = padding + Math.random() * (containerRect.width - rect.width - padding * 2)
    const randomY = padding + Math.random() * (containerRect.height - rect.height - padding * 2)
    
    const body = Matter.Bodies.rectangle(randomX, randomY, rect.width, rect.height, {
      frictionAir: 0.02,
      friction: 0.3,
      density: 0.001,
      restitution: 0.6, // Bounciness
      render: { visible: false }
    })

    bodies.push(body)
  }

  Matter.Composite.add(world, bodies)
  return bodies
}

export default function SixthCard() {
  const containerRef = useRef<HTMLDivElement>(null)
  const engineRef = useRef<Matter.Engine | null>(null)
  const bodiesRef = useRef<Matter.Body[]>([])

  const tags = [
    { text: 'Carbon footprint reduction', className: 'bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Energy optimization', className: 'bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Measure emissions', className: 'bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'ESG compliance', className: 'bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Reduced cloud costs', className: 'bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Report progress', className: 'bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Low-carbon', className: 'bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Sustainability', className: 'bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Regulatory Compliance', className: 'bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Green Tech', className: 'bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' }
  ]

  useEffect(() => {
    if (!containerRef.current || engineRef.current) return

    // First, ensure all tags are visible without physics
    const physicsElements = containerRef.current.querySelectorAll('.physics-tag')
    console.log('Found physics elements:', physicsElements.length)

    // Show elements in their initial positions first
    physicsElements.forEach((element: any) => {
      element.style.visibility = 'visible'
      element.style.opacity = '1'
      element.style.transform = 'none' // Reset any transforms
    })

    // Create physics engine with very light gravity
    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.1, scale: 0.001 }
    })
    engineRef.current = engine

    const containerBounds = containerRef.current.getBoundingClientRect()
    
    // Create walls
    makeWalls(containerBounds, engine.world)

    // Wait longer for DOM elements to be fully ready
    setTimeout(() => {
      if (!containerRef.current) return
      
      const physicsElements = containerRef.current.querySelectorAll('.physics-tag')
      console.log('Found physics elements after timeout:', physicsElements.length)
      
      if (physicsElements.length === 0) {
        console.log('No physics elements found!')
        return
      }

      const bodies = makeBodies(containerRef.current, engine.world, physicsElements as any)
      bodiesRef.current = bodies
      
      console.log('Created bodies:', bodies.length)

      // Mouse constraint for dragging
      const mouse = Matter.Mouse.create(containerRef.current)
      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
          stiffness: 0.8,
          render: { visible: false }
        }
      })
      Matter.Composite.add(engine.world, mouseConstraint)

      // Prevent default mouse events that interfere with dragging
      const mouseElement = mouse.element as any
      if (mouseElement.mousewheel) {
        mouse.element.removeEventListener('mousewheel', mouseElement.mousewheel)
        mouse.element.removeEventListener('DOMMouseScroll', mouseElement.mousewheel)
      }

      // Animation loop with bounds checking
      const animate = () => {
        Matter.Engine.update(engine)

        // Update DOM element positions with bounds checking
        bodies.forEach((body, i) => {
          const element = physicsElements[i] as HTMLElement
          if (element) {
            // Keep elements within bounds
            const containerRect = containerRef.current?.getBoundingClientRect()
            if (containerRect) {
              const x = Math.max(0, Math.min(containerRect.width - element.offsetWidth, body.position.x - element.offsetWidth / 2))
              const y = Math.max(0, Math.min(containerRect.height - element.offsetHeight, body.position.y - element.offsetHeight / 2))
              
              element.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`
              element.style.visibility = 'visible'
              element.style.opacity = '1'
            }
          }
        })

        requestAnimationFrame(animate)
      }
      animate()
    }, 500) // Even longer timeout

    // Cleanup
    return () => {
      if (engineRef.current) {
        Matter.Engine.clear(engineRef.current)
        engineRef.current = null
      }
    }
  }, [])

  // Add some random initial velocities for fun
  const addRandomForce = (index: number) => {
    if (bodiesRef.current[index]) {
      const force = {
        x: (Math.random() - 0.5) * 0.02,
        y: (Math.random() - 0.5) * 0.02
      }
      Matter.Body.applyForce(bodiesRef.current[index], bodiesRef.current[index].position, force)
    }
  }

  return (
    <div className='bg-white mt-20 relative overflow-hidden'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center'>
          {/* Main Heading */}
          <h1 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gray-900 mb-8' style={{ 
            fontFamily: 'Clash Grotesk',
            fontWeight: '500',
            lineHeight: '1.1'
          }}>
            We partner with teams<br />
            who care
          </h1>
          
          {/* Description */}
          <p className='text-lg sm:text-xl text-[#5B5B5B] mb-12 max-w-5xl mx-auto leading-relaxed' style={{ 
            fontFamily: 'Manrope',
            fontWeight: 500,
            lineHeight: '140%',
            letterSpacing: '0%'
          }}>
            Whether you're a sustainability lead, a FinOps Pro, a cloud architect, or someone just starting to care, 
            you're already part of this movement.
          </p>
          
          {/* CTA Button */}
          <button className='inline-flex items-center text-black px-8 py-4 rounded-full text-lg font-medium transition-colors duration-200 mb-20 gap-1'>
            <span style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '140%', letterSpacing: '0%' }}>Let's </span>
            <span style={{ fontFamily: 'Clash Grotesk', fontWeight: 600, lineHeight: '140%', letterSpacing: '0%' }}>SustainIT.</span>
            <img src={arrow} alt="arrow" className='w-8 h-8' />
          </button>
        </div>
      </div>
      
      {/* Physics Playground - Contained within this card only */}
      <div 
        ref={containerRef}
        className='relative h-[300px] mx-auto max-w-6xl overflow-hidden'
        style={{ userSelect: 'none' }}
      >
        {/* Physics-enabled tags */}
         {tags.map((tag, index) => {
           return ( 
             <div
               key={index}
               className={`physics-tag absolute cursor-grab active:cursor-grabbing select-none transition-shadow hover:shadow-xl ${tag.className}`}
               style={{
                 zIndex: 10,
                 visibility: 'visible',
                 opacity: 1
               }}
               onClick={() => addRandomForce(index)}
             >
               {tag.text}
             </div>
           )
         })}
      </div>
    </div>
  )
}
