
    // Helper: animate arrow to collision point with its bubble
    function flyToBubble(arrow, bubble) {
      const lane = arrow.closest('.lane');
      const aRect = arrow.getBoundingClientRect();
      const bRect = bubble.getBoundingClientRect();

      // Distance from arrow's left edge to bubble's right edge, minus a small gap
      const gap = 6;
      const distance = Math.max(0, (aRect.left - (bRect.right + gap)));

      // Animate with a slight "hit" impact
      const anim = arrow.animate(
        [
          { transform: 'translateY(-50%) translateX(0)' },
          { transform: `translateY(-50%) translateX(-${distance}px)` },
          { transform: `translateY(-50%) translateX(-${distance + 2}px)` }, // tiny overshoot
          { transform: `translateY(-50%) translateX(-${distance}px)` }
        ],
        { duration: 650, easing: 'cubic-bezier(.22,.8,.24,1)' }
      );

      anim.addEventListener('finish', () => {
        // Lock final transform
        arrow.style.transform = `translateY(-50%) translateX(-${distance}px)`;
        arrow.disabled = true;

        // Mark bubble as hit and change color
        bubble.classList.add('hit');
        bubble.style.backgroundColor = bubble.dataset.hit;
      }, { once: true });
    }

    // Setup click handlers for each lane
    document.querySelectorAll('.lane').forEach((lane) => {
      const arrow = lane.querySelector('.arrow');
      const bubble = lane.querySelector('.bubble');

      arrow.addEventListener('click', () => {
        if (arrow.disabled) return; // already fired
        flyToBubble(arrow, bubble);
      });
    });

    // Reset behavior
    document.getElementById('reset').addEventListener('click', () => {
      // Reset arrows
      document.querySelectorAll('.arrow').forEach((arrow) => {
        arrow.disabled = false;
        arrow.getAnimations().forEach(a => a.cancel()); // cancel any in-flight animation
        arrow.style.transform = 'translateY(-50%)'; // back to origin (right side)
      });

      // Reset bubbles
      document.querySelectorAll('.bubble').forEach((b) => {
        b.classList.remove('hit');
        b.style.backgroundColor = b.dataset.base;
      });
    });
  