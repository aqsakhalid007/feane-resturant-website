

particlesJS("particles-js", {
  particles: {
    number: {
      value: 100,
      density: { enable: true, value_area: 800 }
    },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.6 },
    size: { value: 2 },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#fcb205",
      opacity: 0.5,
      width: 1
    },
    move: {
      enable: true,
      speed: 5
    }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "snow" },
      onclick: { enable: true, mode: "push" }
    }
  },
  retina_detect: true
});