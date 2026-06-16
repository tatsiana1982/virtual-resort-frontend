/**
 * Image paths matching the Figma Make design (Virtual Resort Guest Journey).
 * Source: figma/ screens — originally Unsplash, saved locally to public/images/.
 */
export const images = {
  backgrounds: {
    welcome: '/images/backgrounds/welcome.jpg',
    arrival: '/images/backgrounds/arrival.jpg',
    resortHub: '/images/backgrounds/resort-hub.jpg',
    restaurant: '/images/backgrounds/restaurant.jpg',
    fitness: '/images/backgrounds/fitness.jpg',
    spa: '/images/backgrounds/spa.jpg',
    pool: '/images/backgrounds/pool.jpg',
    roomService: '/images/backgrounds/room-service.jpg',
    goodbye: '/images/backgrounds/goodbye.jpg',
  },
  rooms: {
    overwater: '/images/rooms/overwater.jpg',
    beachVilla: '/images/rooms/beach-villa.jpg',
    garden: '/images/rooms/garden.jpg',
    penthouse: '/images/rooms/penthouse.jpg',
    treehouse: '/images/rooms/treehouse.jpg',
  },
  roomViews: {
    bedroom: '/images/rooms/view-bedroom.jpg',
    bathroom: '/images/rooms/view-bathroom.jpg',
    terrace: '/images/rooms/view-terrace.jpg',
    ocean: '/images/rooms/view-ocean.jpg',
    sunset: '/images/rooms/view-sunset.jpg',
  },
  hub: {
    room: '/images/hub/room.jpg',
    restaurant: '/images/hub/restaurant.jpg',
    fitness: '/images/hub/fitness.jpg',
    spa: '/images/hub/spa.jpg',
    pool: '/images/hub/pool.jpg',
    roomService: '/images/hub/room-service.jpg',
    checkout: '/images/hub/checkout.jpg',
  },
  scenes: {
    pool: '/images/scenes/pool.jpg',
    spa: '/images/scenes/spa.jpg',
    restaurant: '/images/scenes/restaurant.jpg',
    tshirt: '/images/scenes/tshirt.jpg',
    resortHub: '/images/scenes/resort-hub.jpg',
  },
} as const;
