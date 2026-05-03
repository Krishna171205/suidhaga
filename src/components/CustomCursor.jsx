import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import './CustomCursor.css';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [trail, setTrail] = useState([]);
  const requestRef = useRef();

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName.toLowerCase() === 'button' || 
          e.target.tagName.toLowerCase() === 'a' ||
          e.target.closest('button') || 
          e.target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Animate the thread trail
  useEffect(() => {
    const animateTrail = () => {
      setTrail((prevTrail) => {
        const newTrail = [...prevTrail];
        // Add current mouse pos
        newTrail.unshift({ x: mousePosition.x, y: mousePosition.y });
        // Limit length of thread
        if (newTrail.length > 30) {
          newTrail.pop();
        }
        
        // Add physics (gravity/drag)
        for (let i = 1; i < newTrail.length; i++) {
          const pt = newTrail[i];
          const prevPt = newTrail[i - 1];
          // Pull towards previous point
          pt.x += (prevPt.x - pt.x) * 0.4;
          pt.y += (prevPt.y - pt.y) * 0.4;
          // Add slight gravity
          pt.y += 1;
        }

        return newTrail;
      });
      requestRef.current = requestAnimationFrame(animateTrail);
    };

    requestRef.current = requestAnimationFrame(animateTrail);
    return () => cancelAnimationFrame(requestRef.current);
  }, [mousePosition]);

  // Generate SVG path for the thread
  const generatePath = () => {
    if (trail.length === 0) return '';
    let d = `M ${trail[0].x} ${trail[0].y}`;
    for (let i = 1; i < trail.length - 1; i++) {
      const xc = (trail[i].x + trail[i + 1].x) / 2;
      const yc = (trail[i].y + trail[i + 1].y) / 2;
      d += ` Q ${trail[i].x} ${trail[i].y}, ${xc} ${yc}`;
    }
    // Curve to the last point
    if (trail.length > 1) {
      d += ` L ${trail[trail.length - 1].x} ${trail[trail.length - 1].y}`;
    }
    return d;
  };

  return (
    <>
      <svg className="cursor-thread-svg" style={{ pointerEvents: 'none', position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9998 }}>
        <path 
          d={generatePath()} 
          fill="none" 
          stroke="#C2A878" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          style={{ opacity: 0.6 }}
        />
      </svg>
      
      <motion.div
        className={`cursor-needle ${isHovering ? 'hover' : ''}`}
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
          rotate: isHovering ? 90 : 25 // Tilted metal needle
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
      >
        <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Metal Needle Eye */}
          <path d="M12 2C10.5 2 9.5 3.5 9.5 6C9.5 8.5 10.5 10 12 10C13.5 10 14.5 8.5 14.5 6C14.5 3.5 13.5 2 12 2Z" stroke="#B0B0B0" strokeWidth="2"/>
          {/* Metal Needle Body with gradient for metallic look */}
          <defs>
            <linearGradient id="metalGrad" x1="11" y1="10" x2="13" y2="46" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E0E0E0" />
              <stop offset="0.5" stopColor="#808080" />
              <stop offset="1" stopColor="#B0B0B0" />
            </linearGradient>
          </defs>
          <line x1="12" y1="10" x2="12" y2="46" stroke="url(#metalGrad)" strokeWidth="2" strokeLinecap="round"/>
          <line x1="12" y1="10" x2="12" y2="46" stroke="#FFFFFF" strokeWidth="0.5" strokeLinecap="round" opacity="0.5"/>
        </svg>
      </motion.div>
    </>
  );
};

export default CustomCursor;
