import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import arrow from '../assets/arrow-right.png'
import Matter from 'matter-js'

export default function SixthCard() {
  const navigate = useNavigate()
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasContainerRef = useRef<HTMLDivElement>(null)
  const tagsRef = useRef<HTMLDivElement>(null)
  const [effectStarted, setEffectStarted] = useState(false)

  const tags = [
    { text: 'Carbon footprint reduction', className: 'bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Energy optimization', className: 'bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Measure emissions', className: 'bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'ESG compliance', className: 'bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Reduced cloud costs', className: 'bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Report progress', className: 'bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Low-carbon', className: 'bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Sustainability', className: 'bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Regulatory compliance', className: 'bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' },
    { text: 'Green tech', className: 'bg-[#28A462] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg' }
  ]

  // Start physics effect on scroll
  useEffect(() => {
    if (!containerRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEffectStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    // Reduced motion: the tags stay where the layout put them
    if (!effectStarted || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const { Engine, Render, World, Bodies, Runner, Mouse, MouseConstraint } = Matter

    const canvasContainer = canvasContainerRef.current
    if (!containerRef.current || !canvasContainer || !tagsRef.current) return

    const containerRect = containerRef.current.getBoundingClientRect()
    const width = containerRect.width
    const height = containerRect.height

    if (width <= 0 || height <= 0) return

    // Create engine with better physics
    const engine = Engine.create()
    engine.world.gravity.y = 0.8

    // Create render with transparent background
    const render = Render.create({
      element: canvasContainer,
      engine,
      options: {
        width,
        height,
        background: 'transparent',
        wireframes: false,
        showDebug: false,
        showVelocity: false,
        showAngleIndicator: false,
        showBounds: false,
      },
    })

    // Create boundaries
    const boundaryOptions = {
      isStatic: true,
      render: { fillStyle: 'transparent' },
    }

    const floor = Bodies.rectangle(
      width / 2,
      height + 25,
      width,
      50,
      boundaryOptions
    )
    const leftWall = Bodies.rectangle(
      -25,
      height / 2,
      50,
      height,
      boundaryOptions
    )
    const rightWall = Bodies.rectangle(
      width + 25,
      height / 2,
      50,
      height,
      boundaryOptions
    )
    const ceiling = Bodies.rectangle(
      width / 2,
      -25,
      width,
      50,
      boundaryOptions
    )

    // Get all tag elements
    const tagElements = tagsRef.current.querySelectorAll('.physics-tag')
    
    // Create physics bodies for each tag
    const tagBodies = Array.from(tagElements).map((elem, index) => {
      const htmlElem = elem as HTMLElement
      const rect = htmlElem.getBoundingClientRect()

      // Calculate initial position to match DOM layout - spread across full width
      const columnsPerRow = 5
      const rowHeight = 50
      const colIndex = index % columnsPerRow
      const rowIndex = Math.floor(index / columnsPerRow)
      
      // Position to match the DOM layout
      const leftPercent = 5 + colIndex * (90 / (columnsPerRow - 1)) // Spread from 5% to 95%
      const x = (leftPercent / 100) * width
      const y = 20 + rowIndex * rowHeight

      const body = Bodies.rectangle(x, y, rect.width, rect.height, {
        render: { fillStyle: 'transparent' },
        restitution: 0.6,
        frictionAir: 0.02,
        friction: 0.3,
        density: 0.001,
      })

      // Add more horizontal spread with random velocity
      Matter.Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 8, // Increased horizontal spread even more
        y: Math.random() * -2, // Slight upward initial velocity
      })
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.1)

      return { elem: htmlElem, body }
    })

    // Position elements from the top-left corner and move them with transforms (no layout work per frame)
    const sizes = tagBodies.map(({ elem }) => ({ w: elem.offsetWidth, h: elem.offsetHeight }))
    tagBodies.forEach(({ elem, body }, i) => {
      elem.style.position = 'absolute'
      elem.style.left = '0px'
      elem.style.top = '0px'
      elem.style.willChange = 'transform'
      elem.style.transform = `translate3d(${body.position.x - sizes[i].w / 2}px, ${body.position.y - sizes[i].h / 2}px, 0)`
      elem.style.zIndex = '10'
    })

    // Create mouse constraint for dragging
    const mouse = Mouse.create(containerRef.current)
    // Matter captures the wheel and blocks page scrolling over the playground; let the page scroll
    const mouseWithWheel = mouse as Matter.Mouse & { mousewheel: EventListener }
    containerRef.current.removeEventListener('wheel', mouseWithWheel.mousewheel)
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.9,
        render: { visible: false },
      },
    })
    render.mouse = mouse

    // Add all bodies to world
    World.add(engine.world, [
      floor,
      leftWall,
      rightWall,
      ceiling,
      mouseConstraint,
      ...tagBodies.map((tb) => tb.body),
    ])

    // Create runner
    const runner = Runner.create()
    Runner.run(runner, engine)
    Render.run(render)

    // Sync DOM tags to physics bodies (the runner already steps the engine); paused while off-screen
    let frameId = 0
    const updateLoop = () => {
      tagBodies.forEach(({ body, elem }, i) => {
        const { x, y } = body.position
        elem.style.transform = `translate3d(${x - sizes[i].w / 2}px, ${y - sizes[i].h / 2}px, 0) rotate(${body.angle}rad)`
      })
      frameId = requestAnimationFrame(updateLoop)
    }
    updateLoop()
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!runner.enabled) { runner.enabled = true; Render.run(render); cancelAnimationFrame(frameId); updateLoop() }
      } else {
        runner.enabled = false; Render.stop(render); cancelAnimationFrame(frameId)
      }
    })
    visibility.observe(containerRef.current)

    // Cleanup
    return () => {
      cancelAnimationFrame(frameId)
      visibility.disconnect()
      Mouse.clearSourceEvents(mouse)
      Render.stop(render)
      Runner.stop(runner)
      if (render.canvas && render.canvas.parentNode === canvasContainer) {
        canvasContainer.removeChild(render.canvas)
      }
      World.clear(engine.world, false)
      Engine.clear(engine)
    }
  }, [effectStarted])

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
            Whether you're a sustainability lead, a FinOps pro, a cloud architect, or someone just starting to care, 
            you're already part of this movement.
          </p>
          
          {/* CTA Button */}
          <button onClick={() => navigate('/contact')} className='inline-flex items-center text-black px-8 py-4 rounded-full text-lg font-medium transition-colors duration-200 mb-20 gap-1'>
            <span style={{ fontFamily: 'Clash Grotesk', fontWeight: 500, lineHeight: '140%', letterSpacing: '0%' }}>Let's </span>
            <span style={{ fontFamily: 'Clash Grotesk', fontWeight: 600, lineHeight: '140%', letterSpacing: '0%' }}>SustainIT.</span>
            <img src={arrow} alt="" aria-hidden="true" className='w-8 h-8' />
          </button>
        </div>
      </div>
      
      {/* Physics Playground */}
      <div 
        ref={containerRef}
        className='relative h-[300px] mx-auto max-w-6xl overflow-hidden cursor-pointer'
        style={{ userSelect: 'none' }}
      >
        {/* Tags Container */}
        <div ref={tagsRef} className="relative w-full h-full">
          {tags.map((tag, index) => {
            const columnsPerRow = 5
            const rowHeight = 50
            const colIndex = index % columnsPerRow
            const rowIndex = Math.floor(index / columnsPerRow)
            
            // Calculate position to spread across full width
            const leftPercent = 5 + colIndex * (90 / (columnsPerRow - 1)) // Spread from 5% to 95%
            const topPos = 20 + rowIndex * rowHeight
            
            return (
              <div
                key={index}
                className={`physics-tag cursor-grab active:cursor-grabbing text-md select-none transition-shadow hover:shadow-xl ${tag.className}`}
                style={{
                  fontFamily: 'Clash Grotesk',
                  fontWeight: 500,
                  lineHeight: '140%',
                  letterSpacing: '0%',
                  position: 'absolute',
                  left: `${leftPercent}%`,
                  top: `${topPos}px`,
                  zIndex: 10,
                  visibility: 'visible',
                  opacity: 1,
                }}
              >
                {tag.text}
              </div>
            )
          })}
        </div>

        {/* Canvas container for Matter.js render */}
        <div className="absolute top-0 left-0 z-0 pointer-events-none" ref={canvasContainerRef} />
      </div>
    </div>
  )
}
