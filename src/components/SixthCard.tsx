import React, { useEffect, useRef } from 'react'
import Matter from 'matter-js'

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

  for (let i = 0; i < elements.length; i++) {
    const element = elements[i] as HTMLElement
    const rect = element.getBoundingClientRect()
    const containerRect = container.getBoundingClientRect()
    
    // Position relative to container
    const x = rect.left - containerRect.left + rect.width / 2
    const y = rect.top - containerRect.top + rect.height / 2
    
    const body = Matter.Bodies.rectangle(x, y, rect.width, rect.height, {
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

    // Create physics engine
    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 0.8, scale: 0.001 }
    })
    engineRef.current = engine

    const containerBounds = containerRef.current.getBoundingClientRect()
    
    // Create walls
    makeWalls(containerBounds, engine.world)

    // Wait for DOM elements to be ready
    setTimeout(() => {
      if (!containerRef.current) return
      
      const physicsElements = containerRef.current.querySelectorAll('.physics-tag')
      const bodies = makeBodies(containerRef.current, engine.world, physicsElements as any)
      bodiesRef.current = bodies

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

      // Animation loop
      const animate = () => {
        Matter.Engine.update(engine)

        // Update DOM element positions
        bodies.forEach((body, i) => {
          const element = physicsElements[i] as HTMLElement
          if (element) {
            element.style.transform = `translate(${body.position.x - element.offsetWidth / 2}px, ${body.position.y - element.offsetHeight / 2}px) rotate(${body.angle}rad)`
          }
        })

        requestAnimationFrame(animate)
      }
      animate()
    }, 100)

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
    <div className='bg-white my-20 relative overflow-hidden'>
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
          <p className='text-lg sm:text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed'>
            Whether you're a sustainability lead, a FinOps Pro, a cloud architect, or someone just starting to care, 
            you're already part of this movement.
          </p>
          
          {/* CTA Button */}
          <button className='inline-flex items-center text-black px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-800 transition-colors duration-200 mb-20'>
            Let's <span className='font-bold pl-1'>SustainIT.</span>
            <div className='flex items-center justify-center w-8 h-8 ml-2 bg-black rounded-full'>
              <svg className='w-5 h-5' fill='none' stroke='white' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 8l4 4m0 0l-4 4m4-4H3' />
              </svg>
            </div>
          </button>
        </div>
      </div>
      
      {/* Physics Playground */}
      <div 
        ref={containerRef}
        className='relative h-96 mx-auto max-w-6xl overflow-hidden'
        style={{ userSelect: 'none' }}
      >
        {/* Physics-enabled tags */}
        {tags.map((tag, index) => (
          <div
            key={index}
            className={`physics-tag absolute cursor-grab active:cursor-grabbing select-none transition-shadow hover:shadow-xl ${tag.className}`}
            style={{
              left: `${20 + (index % 5) * 150}px`,
              top: `${50 + Math.floor(index / 5) * 80}px`,
              zIndex: 10
            }}
            onClick={() => addRandomForce(index)}
          >
            {tag.text}
          </div>
        ))}
        
        {/* Ground visual indicator */}
        {/* <div className='absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 opacity-50'></div> */}
        
        {/* Interactive instructions */}
        {/* <div className='absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm border border-gray-200'>
          <p className='text-sm text-gray-600'>
            🎮 <strong>Drag</strong> tags around • <strong>Click</strong> for random force • <strong>Watch</strong> them fall!
          </p>
        </div> */}
        
        {/* <div className='absolute top-4 right-4 flex gap-2'>
          <button 
            onClick={() => {
              bodiesRef.current.forEach(body => {
                Matter.Body.setPosition(body, { 
                  x: Math.random() * (containerRef.current?.offsetWidth || 800), 
                  y: Math.random() * 200 + 50 
                })
                Matter.Body.setVelocity(body, { x: 0, y: 0 })
                Matter.Body.setAngle(body, 0)
              })
            }}
            className='bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-sm border border-gray-200 text-sm text-gray-600 hover:bg-white transition-colors'
          >
            🔄 Reset
          </button>
          <button 
            onClick={() => {
              bodiesRef.current.forEach(body => {
                const force = {
                  x: (Math.random() - 0.5) * 0.05,
                  y: -Math.random() * 0.03
                }
                Matter.Body.applyForce(body, body.position, force)
              })
            }}
            className='bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg shadow-sm border border-gray-200 text-sm text-gray-600 hover:bg-white transition-colors'
          >
            💥 Explode
          </button>
        </div> */}
      </div>
    </div>
  )
}
