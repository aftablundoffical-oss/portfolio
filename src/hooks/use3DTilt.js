import { useEffect } from 'react';

/**
 * A highly optimized custom React hook that applies a smooth 3D tilt effect
 * to a DOM element on mouse hover, using hardware-accelerated CSS transforms.
 * 
 * @param {React.RefObject} ref - The React ref of the element to tilt.
 * @param {Object} options - Customization options.
 * @param {number} options.max - Maximum rotation angle in degrees (default: 15).
 * @param {number} options.perspective - 3D perspective depth in px (default: 1000).
 * @param {number} options.scale - Scale factor on hover (default: 1.02).
 * @param {number} options.speed - Transition speed in ms (default: 300).
 */
export default function use3DTilt(ref, options = {}) {
  const {
    max = 12,
    perspective = 1000,
    scale = 1.03,
    speed = 400
  } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let width = element.offsetWidth;
    let height = element.offsetHeight;
    let left = 0;
    let top = 0;

    const handleMouseEnter = () => {
      const rect = element.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      left = rect.left;
      top = rect.top;
      
      element.style.transition = `transform ${speed}ms cubic-bezier(0.25, 1, 0.5, 1)`;
      element.style.transformStyle = 'preserve-3d';
    };

    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect();
      left = rect.left;
      top = rect.top;
      width = rect.width;
      height = rect.height;

      // Mouse position relative to the element (from 0 to 1)
      const mouseX = (e.clientX - left) / width;
      const mouseY = (e.clientY - top) / height;

      // Calculate tilt angles: X-axis tilts based on vertical mouse, Y-axis on horizontal
      const rotateX = ((0.5 - mouseY) * max).toFixed(2);
      const rotateY = ((mouseX - 0.5) * max).toFixed(2);

      // Disable transition during active dragging/moving for real-time tracking
      element.style.transition = 'transform 100ms cubic-bezier(0.25, 1, 0.5, 1)';
      element.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
    };

    const handleMouseLeave = () => {
      element.style.transition = `transform ${speed}ms cubic-bezier(0.25, 1, 0.5, 1)`;
      element.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [ref, max, perspective, scale, speed]);
}
