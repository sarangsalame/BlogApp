import { NextResponse } from "next/server";

const posts = [
  {
    "id": 1,
    "title": "Exploring the Mountains",
    "content": "A journey through the rocky mountains with breathtaking views and challenging trails.",
    "image": "/images/mountain.jpg",
    "description": `
<article class="mx-auto max-w-3xl space-y-8">
  <!-- Header -->
  <header class="space-y-3">
    <h1 class="text-3xl font-bold tracking-tight text-gray-900">Exploring the Mountains</h1>
    <p class="text-gray-600">A practical, step-by-step field guide to planning, hiking, and thriving in the high country—covering fitness, gear, routes, safety, and sustainable travel.</p>
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
  </header>

  <!-- Intro -->
  <section class="space-y-4">
    <p class="leading-relaxed text-gray-800">
      Mountains captivate us with their scale and serenity. Whether you’re tackling a weekend ridge walk or a multi-day alpine traverse, success comes from thoughtful preparation, respect for weather and terrain, and a steady pace. This guide translates hard-won lessons into clear, actionable steps so you can focus on the joy of moving through wild places.
    </p>
    <div class="rounded-xl bg-blue-50 p-4 text-blue-900">
      <p class="font-medium">At a glance</p>
      <ul class="mt-2 list-disc pl-5 space-y-1">
        <li>Train smart: build aerobic base, strength, and mobility.</li>
        <li>Pack light but complete: layers, navigation, first-aid, water treatment.</li>
        <li>Respect altitude and weather windows; turn around if needed.</li>
      </ul>
    </div>
  </section>

  <!-- Planning -->
  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">1) Planning Your Objective</h2>
    <p class="text-gray-800">
      Choose a route that matches your fitness and skills. Study maps, recent trip reports, and seasonal closures. Align your objective with current snow lines, daylight hours, and water availability.
    </p>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li><span class="font-medium">Route research:</span> compare elevation gain, total distance, and terrain (trail, scree, snow, scrambling).</li>
      <li><span class="font-medium">Permits & access:</span> confirm parking, wilderness permits, and fire restrictions.</li>
      <li><span class="font-medium">Weather stack:</span> check multiple forecasts (mountain-specific) 48–12 hours before departure.</li>
    </ul>
  </section>

  <!-- Training -->
  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">2) Conditioning & Acclimatization</h2>
    <p class="text-gray-800">Blend cardio, leg strength, and mobility 3–4x/week for 6–8 weeks:</p>
    <ol class="list-decimal pl-5 space-y-2 text-gray-800">
      <li><span class="font-medium">Aerobic base:</span> zone-2 hiking, stair climbs, or cycling (40–90 min).</li>
      <li><span class="font-medium">Strength:</span> step-ups, lunges, Romanian deadlifts, core work (2–3 sets).</li>
      <li><span class="font-medium">Mobility:</span> calves, hips, T-spine; finish sessions with 10–15 min mobility.</li>
    </ol>
    <div class="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-yellow-900">
      <p class="font-medium">Altitude note</p>
      <p>If ascending above ~2,500 m, plan a conservative first day and watch for headache, nausea, or dizziness. Descend if symptoms worsen.</p>
    </div>
  </section>

  <!-- Gear -->
  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">3) Dialing in Your Kit</h2>
    <p class="text-gray-800">Aim for lightweight, layered, and weather-ready. A sample checklist:</p>
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <ul class="list-disc pl-5 space-y-1 text-gray-800">
        <li>Footwear: trail runners or light boots, wool socks</li>
        <li>Layers: moisture-wicking base, fleece or active mid, shell</li>
        <li>Sun & wind: cap, buff, sunglasses, SPF 50+</li>
        <li>Hydration: 2–3 L capacity + water filter/tablets</li>
      </ul>
      <ul class="list-disc pl-5 space-y-1 text-gray-800">
        <li>Navigation: map, compass, GPS/phone + power bank</li>
        <li>Emergency: first-aid, headlamp, whistle, foil blanket</li>
        <li>Food: 250–350 kcal/hour (mix of carbs, fat, salt)</li>
        <li>Trekking poles: reduce knee load on descents</li>
      </ul>
    </div>
  </section>

  <!-- On-trail -->
  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">4) On-Trail Strategies</h2>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li><span class="font-medium">Pace:</span> hike at conversational speed; micro-break every 60–90 min.</li>
      <li><span class="font-medium">Fuel & fluids:</span> sip regularly; eat before you feel hungry.</li>
      <li><span class="font-medium">Foot care:</span> treat hot spots early; carry tape and a small blade.</li>
      <li><span class="font-medium">Navigation:</span> confirm position at junctions; track time between landmarks.</li>
    </ul>
    <blockquote class="border-l-4 border-blue-300 pl-4 italic text-gray-700">
      “Summits are optional. Safe returns are not.”
    </blockquote>
  </section>

  <!-- Sustainability -->
  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">5) Leave No Trace</h2>
    <p class="text-gray-800">Travel gently so others can experience the same magic:</p>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li>Stay on durable surfaces; avoid shortcutting switchbacks.</li>
      <li>Pack out all trash and food scraps; strain grey water.</li>
      <li>Give wildlife space; protect fragile alpine plants.</li>
    </ul>
  </section>

  <!-- Quick checklist -->
  <section class="space-y-3">
    <h3 class="text-xl font-semibold">Trip Checklist</h3>
    <div class="rounded-xl bg-gray-50 p-4">
      <ul class="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <li class="flex items-center gap-2"><span class="i">✅</span> Weather & route confirmed</li>
        <li class="flex items-center gap-2"><span class="i">✅</span> Layers & lights packed</li>
        <li class="flex items-center gap-2"><span class="i">✅</span> Water treatment & snacks</li>
        <li class="flex items-center gap-2"><span class="i">✅</span> Emergency contact shared</li>
      </ul>
    </div>
  </section>

  <!-- Closing -->
  <footer class="space-y-3">
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
    <p class="text-gray-800">
      The mountain teaches patience, humility, and presence. Plan well, move deliberately, and let the landscape do what it does best—reset your sense of wonder.
    </p>
  </footer>
</article>
      `,
  },
  {
    "id": 2,
    "title": "City Life Adventures",
    "content": "Experiencing the hustle and bustle of downtown with hidden gems in every corner.",
    "image": "/images/city_life.jpg",
    'description': `
<article class="mx-auto max-w-3xl space-y-8">
  <header class="space-y-3">
    <h1 class="text-3xl font-bold tracking-tight text-gray-900">City Life Adventures</h1>
    <p class="text-gray-600">Navigate neighborhoods, taste cultures, and uncover hidden pockets of calm in the urban maze.</p>
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
  </header>

  <section class="space-y-4">
    <p class="text-gray-800 leading-relaxed">
      Cities are living organisms—layered with history, innovation, and ritual. This guide helps you design memorable city days that balance discovery with downtime, so you finish energized rather than overwhelmed.
    </p>
    <div class="rounded-xl bg-purple-50 p-4 text-purple-900">
      <p class="font-medium">City day formula</p>
      <ol class="mt-2 list-decimal pl-5 space-y-1">
        <li>Start with a neighborhood walk and a café anchor.</li>
        <li>Plan one signature experience (museum, market, performance).</li>
        <li>Leave space for serendipity—street art alleys and indie bookstores.</li>
      </ol>
    </div>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">1) Neighborhood Mapping</h2>
    <p class="text-gray-800">Pick 2–3 adjacent districts and connect them by foot or transit.</p>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li>Look for local bakeries, pocket parks, and mid-block courtyards.</li>
      <li>Note transit hubs and late-night options for a safe return.</li>
      <li>Seek community calendars for pop-ups and open studios.</li>
    </ul>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">2) Culture & Food</h2>
    <p class="text-gray-800">Eat where conversation is loud and menus are short.</p>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li>Markets for breakfast; food trucks for lunch; neighborhood bistros for dinner.</li>
      <li>Order one unfamiliar dish; chat with staff about origin stories.</li>
      <li>Time your museum entry to off-peak hours for quiet galleries.</li>
    </ul>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">3) Slow the Pace</h2>
    <p class="text-gray-800">Balance stimulation with stillness.</p>
    <div class="rounded-lg border border-blue-200 bg-blue-50 p-4">
      <ul class="list-disc pl-5 space-y-1 text-gray-800">
        <li>Journal in a sundrenched window seat.</li>
        <li>Let a playlist score your tram ride across the river.</li>
        <li>Watch the city shift from golden hour to neon.</li>
      </ul>
    </div>
  </section>

  <footer class="space-y-3">
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
    <p class="text-gray-800">The best city adventures feel both curated and open-ended—trust your feet and follow your curiosity.</p>
  </footer>
</article>
      `,
  },
  {
    "id": 3,
    "title": "Beachside Morning",
    "content": "Waking up to the sound of waves and a sunrise that paints the sky in golden hues.",
    "image": "/images/beachside.jpg",
    "description": `
<article class="mx-auto max-w-3xl space-y-8">
  <header class="space-y-3">
    <h1 class="text-3xl font-bold tracking-tight text-gray-900">Beachside Morning</h1>
    <p class="text-gray-600">A restorative routine for sunrise seekers—movement, mindfulness, and simple rituals by the sea.</p>
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
  </header>

  <section class="space-y-4">
    <p class="text-gray-800 leading-relaxed">
      Dawn at the shoreline is an invitation to reset. The world is quieter; senses are sharper. This template anchors your morning in three arcs: move, savor, and explore.
    </p>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">1) Move</h2>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li>Barefoot walk at the waterline—10–15 minutes.</li>
      <li>Mobility flow: hips, ankles, and T-spine.</li>
      <li>Optional swim: stay between flags; know rip current escapes.</li>
    </ul>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">2) Savor</h2>
    <p class="text-gray-800">Build a simple beach breakfast kit.</p>
    <div class="rounded-lg bg-amber-50 p-4 text-amber-900">
      <ul class="list-disc pl-5 space-y-1">
        <li>Thermos coffee or citrusy iced tea.</li>
        <li>Yogurt, fruit, nut butter, and granola.</li>
        <li>Notebook for sunrise sketches or gratitude lines.</li>
      </ul>
    </div>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">3) Explore</h2>
    <p class="text-gray-800">Tide pools, dunes, and boardwalks each offer their own textures—read signage, tread lightly, and leave no trace.</p>
  </section>

  <footer class="space-y-3">
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
    <p class="text-gray-800">Carry the morning with you: a slower cadence, salty hair, and a pocket of sand you’ll find days later.</p>
  </footer>
</article>
      `,
  },
  {
    "id": 4,
    "title": "Tech Trends 2025",
    "content": "The future of AI, blockchain, and green tech is reshaping industries worldwide.",
    "image": "/images/tech2025.jpg",
    "description": `
<article class="mx-auto max-w-3xl space-y-8">
  <header class="space-y-3">
    <h1 class="text-3xl font-bold tracking-tight text-gray-900">Tech Trends 2025</h1>
    <p class="text-gray-600">A clear, human-centric look at the tools and shifts likely to matter most this year.</p>
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
  </header>

  <section class="space-y-4">
    <p class="text-gray-800 leading-relaxed">
      Trends are only useful when they map to decisions. Below, we highlight technologies shaping everyday life and work, with pragmatic takeaways rather than hype.
    </p>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">1) Practical AI</h2>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li>Agentic workflows: task planning, tool use, and safe automation.</li>
      <li>On-device models: privacy-friendly, low-latency experiences.</li>
      <li>Design focus: explainability, fail-safes, and human override.</li>
    </ul>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">2) Trust & Identity</h2>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li>Verifiable credentials and passkeys reduce friction and fraud.</li>
      <li>Blockchain where it counts: supply chain, tickets, and provenance.</li>
    </ul>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">3) Climate Tech</h2>
    <p class="text-gray-800">Electrification, storage, and efficiency continue to compound.</p>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li>Heat pumps and smart panels mainstream in new builds.</li>
      <li>Local microgrids + community solar increase resilience.</li>
    </ul>
  </section>

  <footer class="space-y-3">
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
    <p class="text-gray-800">Adopt selectively, measure outcomes, and keep humans at the center.</p>
  </footer>
</article>
      `
  },
  {
    "id": 5,
    "title": "Culinary Journey",
    "content": "Tasting flavors from around the world in one incredible street food festival.",
    "image": "/images/cutlery.jpg",
    "description": `
<article class="mx-auto max-w-3xl space-y-8">
  <header class="space-y-3">
    <h1 class="text-3xl font-bold tracking-tight text-gray-900">Culinary Journey</h1>
    <p class="text-gray-600">Taste as a passport—how to explore cities through markets, stalls, and family kitchens with curiosity and respect.</p>
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
  </header>

  <section class="space-y-4">
    <p class="text-gray-800 leading-relaxed">
      Great food is memory in motion. This guide shows you how to build food-forward itineraries, talk to vendors, and order like a local while honoring traditions and dietary needs.
    </p>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">1) Markets First</h2>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li>Go early for fresh produce and fewer lines.</li>
      <li>Follow the longest queue—locals know best.</li>
      <li>Ask about regional spices and how they’re used at home.</li>
    </ul>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">2) Street Food Etiquette</h2>
    <ul class="list-disc pl-5 space-y-2 text-gray-800">
      <li>Watch how dishes are assembled before ordering.</li>
      <li>Start mild, then explore heat and sour profiles.</li>
      <li>Carry cash and small bills; tip generously where appropriate.</li>
    </ul>
  </section>

  <section class="space-y-3">
    <h2 class="text-2xl font-semibold">3) Dietary Flexibility</h2>
    <p class="text-gray-800">Learn basic phrases for allergies or preferences; many vendors can adapt if you ask early.</p>
  </section>

  <footer class="space-y-3">
    <div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
    <p class="text-gray-800">Eat with gratitude, share what you learn, and carry flavors forward into your own kitchen.</p>
  </footer>
</article>
      `
  },
  {
    'id': 6,
    'title': "Art in Motion",
    'content': "Exploring modern art exhibits that combine sound, visuals, and interactivity.",
    'image': "/images/abstractart.jpg",
    "description": `
          <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
            <h2 class="text-3xl font-bold mb-4">Art in Motion: A Journey into Modern Expression</h2>
            <p class="mb-4">Art is no longer limited to the static paintings of traditional galleries. In the 21st century, art has evolved into a multidimensional experience where motion, sound, light, and interactivity merge to challenge our senses. “Art in Motion” celebrates this revolution, inviting audiences to immerse themselves in experiences that feel alive and dynamic.</p>
            
            <h3 class="text-2xl font-semibold mt-6 mb-3">Key Elements of Modern Motion Art</h3>
            <ul class="list-disc list-inside mb-6 space-y-2">
              <li><strong>Sound Integration:</strong> From ambient sounds to beats synchronized with visuals, soundscapes create emotional depth.</li>
              <li><strong>Interactive Installations:</strong> Audiences don’t just view art; they participate in its creation by touching, moving, or speaking.</li>
              <li><strong>Light and Projection:</strong> Digital projections transform walls into living canvases that morph with time and perspective.</li>
              <li><strong>Technology Fusion:</strong> Virtual reality (VR), augmented reality (AR), and AI breathe life into static concepts.</li>
            </ul>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Why It Matters</h3>
            <p class="mb-4">Art in motion blurs the line between creator and audience. It challenges us to rethink the role of art in society—not as a product to be observed, but as an evolving experience that mirrors our interactions with the world. These installations often raise awareness about social, political, and environmental issues, delivering powerful messages in ways traditional mediums cannot.</p>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Examples You Must See</h3>
            <ol class="list-decimal list-inside mb-6 space-y-2">
              <li><em>TeamLab Borderless, Tokyo:</em> An immersive digital art museum where rooms transform with light, projections, and interactivity.</li>
              <li><em>Rain Room, Random International:</em> Walk through rain without getting wet, thanks to motion sensors tracking your movement.</li>
              <li><em>AR Street Murals:</em> Murals that come alive through your smartphone camera, blending urban culture with futuristic tech.</li>
            </ol>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Takeaway</h3>
            <p class="mb-4">Art in motion is not just about aesthetics; it’s about redefining engagement. It reflects the interconnectedness of technology, culture, and human emotion. In a world where attention spans are shrinking, motion art keeps us engaged, reminding us that creativity is boundless.</p>
          </section>
        `
  },
  {
    id: 7,
    title: "Mindful Living",
    content: "A guide to slowing down, breathing deeply, and living intentionally.",
    image: "/images/mindful.jpeg",
    description: `
          <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
            <h2 class="text-3xl font-bold mb-4">Mindful Living: The Art of Being Present</h2>
            <p class="mb-4">In today’s fast-paced digital world, many of us live on autopilot—scrolling endlessly, multitasking constantly, and rarely pausing to savor the moment. Mindful living is a conscious choice to slow down, breathe deeply, and align our daily actions with our inner values. It is not about perfection but presence.</p>
            
            <h3 class="text-2xl font-semibold mt-6 mb-3">Pillars of Mindful Living</h3>
            <ul class="list-disc list-inside mb-6 space-y-2">
              <li><strong>Awareness:</strong> Recognizing thoughts, feelings, and sensations without judgment.</li>
              <li><strong>Intention:</strong> Acting with clarity instead of reacting impulsively.</li>
              <li><strong>Gratitude:</strong> Appreciating small joys—from a warm cup of tea to a sunset.</li>
              <li><strong>Balance:</strong> Harmonizing work, rest, and play.</li>
            </ul>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Daily Practices</h3>
            <ol class="list-decimal list-inside mb-6 space-y-2">
              <li>Start your morning with 5 minutes of deep breathing or meditation.</li>
              <li>Keep a gratitude journal where you write three things daily.</li>
              <li>Practice mindful eating—savor each bite without distractions.</li>
              <li>Limit screen time and create digital detox windows.</li>
              <li>Take mindful walks where you notice your surroundings fully.</li>
            </ol>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Benefits of Mindful Living</h3>
            <p class="mb-4">Mindful living improves focus, reduces stress, and deepens relationships. Research also shows it enhances creativity and resilience, making it a powerful tool in both personal and professional life.</p>
  
            <blockquote class="border-l-4 border-blue-500 pl-4 italic text-gray-600 mb-6">
              "Mindfulness isn’t difficult. What’s difficult is remembering to be mindful." – Sharon Salzberg
            </blockquote>
          </section>
        `
  },
  {
    id: 8,
    title: "Travel Hacks",
    content: "Top tips to save money, pack smart, and maximize every trip.",
    image: "/images/travelltips.jpg",
    description: `
          <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
            <h2 class="text-3xl font-bold mb-4">Travel Hacks: Smart Tips for Every Explorer</h2>
            <p class="mb-4">Traveling is one of life’s greatest joys, but it often comes with stress—overpacking, overspending, or missing out on hidden gems. With the right hacks, however, you can transform your journeys into smooth, cost-effective, and unforgettable experiences.</p>
            
            <h3 class="text-2xl font-semibold mt-6 mb-3">Packing Hacks</h3>
            <ul class="list-disc list-inside mb-6 space-y-2">
              <li>Use packing cubes to organize clothes and save space.</li>
              <li>Roll clothes instead of folding to prevent wrinkles.</li>
              <li>Carry a multi-use scarf—it doubles as a blanket, towel, or pillow.</li>
            </ul>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Money-Saving Hacks</h3>
            <ul class="list-disc list-inside mb-6 space-y-2">
              <li>Book flights midweek when prices are lower.</li>
              <li>Use local transport instead of taxis.</li>
              <li>Download offline maps to avoid roaming charges.</li>
            </ul>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Experience Hacks</h3>
            <ol class="list-decimal list-inside mb-6 space-y-2">
              <li>Wake up early to visit tourist spots without crowds.</li>
              <li>Learn basic local phrases—it creates instant connections.</li>
              <li>Ask locals for food recommendations instead of relying on apps.</li>
            </ol>
          </section>
        `
  },
  {
    id: 9,
    title: "Gardening 101",
    content: "Starting your own balcony garden with easy-to-grow herbs and flowers.",
    image: "/images/gardening101.jpg",
    description: `
          <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
            <h2 class="text-3xl font-bold mb-4">Gardening 101: A Beginner’s Guide</h2>
            <p class="mb-4">Gardening is more than a hobby—it’s therapy, science, and art combined. Whether you have a backyard or just a small balcony, growing plants connects you with nature and offers peace of mind.</p>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Why Start Gardening?</h3>
            <ul class="list-disc list-inside mb-6 space-y-2">
              <li>Fresh, organic herbs and vegetables at your fingertips.</li>
              <li>A natural way to relieve stress and anxiety.</li>
              <li>Beautifies your living space with colors and fragrance.</li>
            </ul>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Steps for Beginners</h3>
            <ol class="list-decimal list-inside mb-6 space-y-2">
              <li>Choose easy-to-grow plants like mint, basil, or marigold.</li>
              <li>Use pots with proper drainage.</li>
              <li>Water consistently, but avoid overwatering.</li>
              <li>Place plants where they receive adequate sunlight.</li>
            </ol>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Pro Tip</h3>
            <p class="mb-4">Start small, maybe with 2–3 plants, and expand gradually as you gain confidence. Remember, every plant teaches patience.</p>
          </section>
        `
  },
  {
    id: 10,
    title: "Fitness at Home",
    content: "Simple and effective workouts to stay active without going to the gym.",
    image: "/images/homefiteness.jpg",
    description: `
          <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
            <h2 class="text-3xl font-bold mb-4">Fitness at Home: Stay Strong Without a Gym</h2>
            <p class="mb-4">You don’t need an expensive gym membership to stay fit. With a few simple routines and minimal equipment, you can maintain your health and energy right at home.</p>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Best Home Workouts</h3>
            <ul class="list-disc list-inside mb-6 space-y-2">
              <li><strong>Bodyweight Exercises:</strong> Push-ups, squats, and planks strengthen multiple muscle groups.</li>
              <li><strong>HIIT Workouts:</strong> 20 minutes of high-intensity training burns more calories than an hour of jogging.</li>
              <li><strong>Yoga:</strong> Improves flexibility, balance, and mental clarity.</li>
            </ul>
  
            <h3 class="text-2xl font-semibold mt-6 mb-3">Tips for Success</h3>
            <ol class="list-decimal list-inside mb-6 space-y-2">
              <li>Set a fixed time each day for workouts.</li>
              <li>Use household items like water bottles as dumbbells.</li>
              <li>Track your progress with a journal or fitness app.</li>
            </ol>
          </section>
        `
  },
  {
    id: 11,
    title: "Photography Secrets",
    content: "Tips to take professional-looking photos using just your phone.",
    image: "/images/photography.jpg",
    description: `
      <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
        <h2 class="text-3xl font-bold mb-4">Photography Secrets: Mastering Shots with Just Your Phone</h2>
        <p class="mb-4">Photography has become more accessible than ever, thanks to powerful smartphone cameras. Yet, not all photos stand out. What separates a casual snapshot from a professional-looking image is technique. With the right approach, you can turn everyday moments into stunning captures without expensive gear.</p>
        
        <h3 class="text-2xl font-semibold mt-6 mb-3">Key Techniques</h3>
        <ul class="list-disc list-inside mb-6 space-y-2">
          <li><strong>Lighting:</strong> Natural light is your best friend—shoot during golden hours for warm, flattering tones.</li>
          <li><strong>Composition:</strong> Apply the rule of thirds, symmetry, and leading lines for balanced shots.</li>
          <li><strong>Angles:</strong> Change perspectives—shoot from above, below, or diagonally to add depth.</li>
          <li><strong>Focus & Depth:</strong> Tap on the subject to lock focus and use portrait mode for blurred backgrounds.</li>
        </ul>

        <h3 class="text-2xl font-semibold mt-6 mb-3">Common Mistakes to Avoid</h3>
        <ol class="list-decimal list-inside mb-6 space-y-2">
          <li>Overusing filters that distort natural beauty.</li>
          <li>Shooting against harsh light without proper adjustments.</li>
          <li>Ignoring the background clutter that distracts from the subject.</li>
        </ol>

        <h3 class="text-2xl font-semibold mt-6 mb-3">Pro Tips</h3>
        <ul class="list-disc list-inside mb-6 space-y-2">
          <li>Clean your lens often—it’s the simplest hack for sharper images.</li>
          <li>Use grid lines to maintain alignment and horizon balance.</li>
          <li>Edit lightly—adjust brightness, contrast, and saturation, but keep it natural.</li>
        </ul>

        <p class="mb-4">Remember: the best camera is the one you have with you. With these secrets, your phone can capture images worthy of a portfolio.</p>
      </section>
    `
  },
  {
    id: 12,
    title: "Night Sky Wonders",
    content: "Stargazing guide to planets, constellations, and meteor showers.",
    image: "/images/nightsky.jpg",
    description: `
      <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
        <h2 class="text-3xl font-bold mb-4">Night Sky Wonders: A Stargazer’s Guide</h2>
        <p class="mb-4">The night sky has fascinated humans for centuries. From the glowing moon to the scattered constellations, it tells stories, guides travelers, and inspires wonder. Stargazing is more than just looking up—it’s an invitation to connect with the universe.</p>
        
        <h3 class="text-2xl font-semibold mt-6 mb-3">What You Can See</h3>
        <ul class="list-disc list-inside mb-6 space-y-2">
          <li><strong>Constellations:</strong> Orion, Ursa Major, and Cassiopeia are beginner-friendly to spot.</li>
          <li><strong>Planets:</strong> Venus (the evening star), Mars, Jupiter, and Saturn are visible with the naked eye.</li>
          <li><strong>Meteor Showers:</strong> The Perseids and Geminids offer dazzling displays annually.</li>
          <li><strong>Milky Way:</strong> On clear nights away from city lights, the galaxy paints the sky in a glowing band.</li>
        </ul>

        <h3 class="text-2xl font-semibold mt-6 mb-3">Tips for Stargazing</h3>
        <ol class="list-decimal list-inside mb-6 space-y-2">
          <li>Find a dark location away from light pollution.</li>
          <li>Use a star map app to identify constellations.</li>
          <li>Carry binoculars or a beginner telescope for detailed views.</li>
          <li>Dress warmly—nights outdoors can get chilly.</li>
        </ol>

        <blockquote class="border-l-4 border-indigo-500 pl-4 italic text-gray-600 mb-6">
          "We are all made of stardust." – Carl Sagan
        </blockquote>
      </section>
    `
  },
  {
    id: 13,
    title: "Startup Stories",
    content: "Inspiring journeys of founders who turned small ideas into big companies.",
    image: "/images/startupstories.jpg",
    description: `
      <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
        <h2 class="text-3xl font-bold mb-4">Startup Stories: From Idea to Impact</h2>
        <p class="mb-4">Every startup begins with an idea—sometimes in a dorm room, a garage, or a coffee shop. What makes certain founders stand out is their persistence, creativity, and ability to turn vision into reality. Startup stories inspire us to dream bigger and remind us that challenges are stepping stones to success.</p>

        <h3 class="text-2xl font-semibold mt-6 mb-3">Key Lessons from Entrepreneurs</h3>
        <ul class="list-disc list-inside mb-6 space-y-2">
          <li><strong>Embrace Failure:</strong> Every failed attempt is data that guides you closer to success.</li>
          <li><strong>Customer First:</strong> The best companies solve real problems for real people.</li>
          <li><strong>Adaptability:</strong> Markets change—great startups pivot when necessary.</li>
          <li><strong>Teamwork:</strong> A strong team with diverse skills accelerates growth.</li>
        </ul>

        <h3 class="text-2xl font-semibold mt-6 mb-3">Famous Examples</h3>
        <ol class="list-decimal list-inside mb-6 space-y-2">
          <li><em>Airbnb:</em> Started by renting air mattresses during a conference, now a global travel giant.</li>
          <li><em>WhatsApp:</em> Began as a status-sharing app, later became the world’s favorite messaging tool.</li>
          <li><em>OYO Rooms:</em> Founded in India, disrupted hospitality by standardizing budget stays.</li>
        </ol>

        <p class="mb-4">Startup journeys aren’t overnight successes—they are built on late nights, risks, and a vision that refuses to die. If you have an idea, nurture it. You might just create the next big story.</p>
      </section>
    `
  },
  {
    id: 14,
    title: "Minimalist Lifestyle",
    content: "Decluttering your space and mind to focus on what truly matters.",
    image: "/images/minimilst.jpg",
    description: `
      <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
        <h2 class="text-3xl font-bold mb-4">Minimalist Lifestyle: Living with Less, Enjoying More</h2>
        <p class="mb-4">Minimalism isn’t about deprivation—it’s about liberation. By removing excess, you create space for clarity, peace, and what truly matters. A minimalist lifestyle simplifies not just your home, but also your mindset.</p>
        
        <h3 class="text-2xl font-semibold mt-6 mb-3">Core Principles</h3>
        <ul class="list-disc list-inside mb-6 space-y-2">
          <li><strong>Declutter:</strong> Remove items that don’t serve a purpose or bring joy.</li>
          <li><strong>Intentional Living:</strong> Make decisions aligned with your values, not trends.</li>
          <li><strong>Quality over Quantity:</strong> Invest in fewer, durable items instead of many disposable ones.</li>
          <li><strong>Mindful Consumption:</strong> Buy less, waste less, live consciously.</li>
        </ul>

        <h3 class="text-2xl font-semibold mt-6 mb-3">Benefits</h3>
        <ol class="list-decimal list-inside mb-6 space-y-2">
          <li>Less clutter means less stress and more clarity.</li>
          <li>Financial freedom through reduced spending.</li>
          <li>Eco-friendly lifestyle with lower waste generation.</li>
        </ol>

        <p class="mb-4">Minimalism is not a one-time act but a continuous practice. The goal is not an empty home, but a meaningful one where every item serves a purpose.</p>
      </section>
    `
  },
  {
    id: 15,
    title: "Adventure Sports",
    content: "Skydiving, rafting, and extreme adventures for adrenaline junkies.",
    image: "/images/sports.jpg",
    description: `
      <section class="prose prose-lg max-w-none p-6 bg-white shadow-lg rounded-lg">
        <h2 class="text-3xl font-bold mb-4">Adventure Sports: Thrills Beyond Limits</h2>
        <p class="mb-4">For thrill-seekers, adventure sports provide the ultimate rush of adrenaline. These experiences push both the body and mind, breaking fears and creating unforgettable memories. From soaring in the sky to battling rivers, adventure sports redefine courage.</p>
        
        <h3 class="text-2xl font-semibold mt-6 mb-3">Popular Adventure Sports</h3>
        <ul class="list-disc list-inside mb-6 space-y-2">
          <li><strong>Skydiving:</strong> Freefalling thousands of feet offers unmatched exhilaration.</li>
          <li><strong>White-Water Rafting:</strong> Navigate wild rapids for a mix of fear and fun.</li>
          <li><strong>Bungee Jumping:</strong> A leap of faith that tests your trust and nerves.</li>
          <li><strong>Mountain Biking:</strong> Conquer rough terrains while testing endurance.</li>
        </ul>

        <h3 class="text-2xl font-semibold mt-6 mb-3">Safety First</h3>
        <p class="mb-4">While adventure sports are thrilling, they demand preparation. Always follow safety guidelines, use proper gear, and go with certified trainers. Respect nature and your own limits.</p>

        <p class="mb-4">Adventure sports remind us that life is not about comfort zones—it’s about exploring the edge, discovering strength, and feeling alive.</p>
      </section>
    `
  },
  {
    id: 16,
    title: "Café Culture",
    content:
      "Exploring hidden coffee shops that brew stories as rich as their coffee.",
    image: "/images/cafeculture.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header class="space-y-2">
  <h1 class="text-3xl font-bold text-gray-900">Café Culture</h1>
  <p class="text-gray-600">How cafés became social hubs, creative studios, and anchors of urban life.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="space-y-4 text-gray-800">
  <p class="leading-relaxed">
    Cafés are more than a place to grab a caffeine hit—they are micro-communities where conversations ripple, ideas incubate, and strangers become familiar faces. From third-wave specialty shops to cozy family-run kiosks, café culture blends craft, hospitality, and place-making.
  </p>

  <div class="rounded-md bg-amber-50 p-4 text-amber-900">
    <p class="font-medium">What to look for</p>
    <ul class="list-disc pl-5 mt-2 space-y-1">
      <li>Careful brewing methods (pour-over, siphon, espresso).</li>
      <li>Ambience that fits your mood—quiet corners, communal tables, outdoor seating.</li>
      <li>Local pastries, board games, small exhibitions or live music nights.</li>
    </ul>
  </div>

  <h2 class="text-2xl font-semibold">A Day at a Great Café</h2>
  <ol class="list-decimal pl-5 space-y-2">
    <li><strong>Morning:</strong> A single-origin espresso, a short walk, and newspapers or quiet reading.</li>
    <li><strong>Afternoon:</strong> Meetings over filter coffee; freelancers on laptops—soft background hum of creativity.</li>
    <li><strong>Evening:</strong> Community events—poetry slams, open mic nights, or a rotating local artist’s pop-up.</li>
  </ol>

  <h2 class="text-2xl font-semibold">Sustainability & Community</h2>
  <p>
    Many modern cafés focus on direct trade, compostable packaging, and building relationships with farmers. A café that engages its neighborhood often becomes a cultural home for locals and visitors alike.
  </p>
</section>

<footer class="text-gray-700">
  <p>Next time you sit with your cup, notice the small rituals—the grind, the steam, the murmur—and how they stitch a place to memory.</p>
</footer>
</article>
    `,
  },

  {
    id: 17,
    title: "Remote Work Tips",
    content:
      "Balancing productivity, flexibility, and well-being while working remotely.",
    image: "/images/remoteworking.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Remote Work Tips</h1>
  <p class="text-gray-600">Practical guidance to stay productive, connected, and sane when your office is anywhere.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p class="leading-relaxed">
    Remote work unlocks flexibility but also introduces new pitfalls—blurred boundaries, loneliness, and distraction. The key is to design routines, tools, and boundaries that preserve both output and wellbeing.
  </p>

  <h2 class="text-2xl font-semibold">Structure Your Day</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li><strong>Fixed start & end:</strong> Signal the beginning and close of your workday to avoid creep.</li>
    <li><strong>Time blocking:</strong> Reserve chunks for deep work, quick calls, and breaks.</li>
    <li><strong>Daily standups:</strong> A short team sync keeps alignment and prevents isolation.</li>
  </ul>

  <h2 class="text-2xl font-semibold">Workspace & Ergonomics</h2>
  <p>
    Invest in a comfortable chair, monitor or laptop riser, and good lighting. A dedicated workspace helps your brain switch into professional mode.
  </p>

  <h2 class="text-2xl font-semibold">Communication & Culture</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Over-communicate context in async messages (what you did, why, and next steps).</li>
    <li>Use brief video check-ins to build rapport—face time matters.</li>
    <li>Plan occasional in-person meetups if possible; relationships strengthen cohesion.</li>
  </ul>

  <div class="rounded-md bg-blue-50 p-4 text-blue-900">
    <p class="font-medium">Self-care</p>
    <p>Take walks, hydrate, and separate work from life with simple rituals (a closing checklist, a short wind-down walk).</p>
  </div>
</section>

<footer class="text-gray-700">
  <p>Remote work is a skill—cultivate it with structure, humility, and attention to wellbeing.</p>
</footer>
</article>
    `,
  },

  {
    id: 18,
    title: "Books That Inspire",
    content: "A curated list of must-read books that expand your perspective.",
    image: "/images/inspiringBooks.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Books That Inspire</h1>
  <p class="text-gray-600">Selections to spark curiosity, resilience, and fresh thinking—perfect for reading lists and long flights.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4 leading-relaxed">
  <p>
    Books condense lifetimes of thought into pages you can carry. The selections below span practical frameworks, philosophical inquiries, and narrative sparks that often change how people see the world.
  </p>

  <h2 class="text-2xl font-semibold">Recommended Reads</h2>
  <ol class="list-decimal pl-5 space-y-3">
    <li><strong><em>Atomic Habits</em> — James Clear</strong>: Tiny changes compound—habit design, environment shaping, and identity-based practice.</li>
    <li><strong><em>Sapiens</em> — Yuval Noah Harari</strong>: A sweeping history that reframes humanity’s shared myths and systems.</li>
    <li><strong><em>The Power of Now</em> — Eckhart Tolle</strong>: A gentle guide to presence and freeing yourself from continuous thinking.</li>
    <li><strong><em>Man’s Search for Meaning</em> — Viktor Frankl</strong>: How meaning transforms suffering into purpose.</li>
  </ol>

  <h2 class="text-2xl font-semibold">How to Read for Growth</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Read actively—underline, take notes, and summarize key takeaways.</li>
    <li>Rotate genres—fiction fuels empathy; nonfiction hones frameworks.</li>
    <li>Discuss books with others to deepen understanding and retention.</li>
  </ul>

  <div class="rounded-md bg-indigo-50 p-4 text-indigo-900">
    <p class="font-medium">Reading ritual</p>
    <p>Try 20–30 minutes nightly—over months, small sessions accumulate into meaningful change.</p>
  </div>
</section>

<footer class="text-gray-700">
  <p>Books are companions across seasons—pick one that asks better questions and let it change how you move in the world.</p>
</footer>
</article>
    `,
  },

  {
    id: 19,
    title: "Music Vibes",
    content: "How music influences mood, focus, and creativity.",
    image: "/images/musicvibes.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Music Vibes</h1>
  <p class="text-gray-600">The role of music in shaping emotion, productivity, and collective experiences.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p class="leading-relaxed">
    Music is a powerful mood-shifter—its rhythms, harmonies, and textures directly affect our nervous system. Whether you need energy for a workout, concentration for deep work, or calm before sleep, the right playlist is an underrated productivity tool.
  </p>

  <h2 class="text-2xl font-semibold">Playlists by Purpose</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li><strong>Focus:</strong> Low-lyric, steady-tempo (lo-fi, instrumental electronic, classical minimalism).</li>
    <li><strong>Energy:</strong> Upbeat pop, funk, or high-tempo electronic for workouts or creative sprints.</li>
    <li><strong>Relaxation:</strong> Ambient, acoustic, or slow jazz to wind down.</li>
  </ul>

  <h2 class="text-2xl font-semibold">Using Music Intentionally</h2>
  <ol class="list-decimal pl-5 space-y-2">
    <li>Match tempo to task—slower for reflection, faster for repetitive physical work.</li>
    <li>Volume matters—soft enough to stay background, loud enough to cue momentum.</li>
    <li>Swap tracks regularly to avoid habituation and maintain novelty.</li>
  </ol>

  <div class="rounded-md bg-rose-50 p-4 text-rose-900">
    <p class="font-medium">Sound & memory</p>
    <p>Music ties tightly to memory—songs can instantly transport you to moments and feelings years old.</p>
  </div>
</section>

<footer class="text-gray-700">
  <p>Choose your soundtrack deliberately; with music as an ally, ordinary moments become cinematic.</p>
</footer>
</article>
    `,
  },

  {
    id: 20,
    title: "Cultural Festivals",
    content: "Celebrating diversity through traditions, food, and performances.",
    image: "/images/culturalfest.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Cultural Festivals</h1>
  <p class="text-gray-600">How festivals preserve traditions, build belonging, and create unforgettable communal experiences.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p class="leading-relaxed">
    Festivals bring communities together to celebrate heritage, seasons, and shared values. They are living museums—full of music, food, dance, and rituals that transmit culture across generations.
  </p>

  <h2 class="text-2xl font-semibold">What to Expect</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Colorful parades and traditional costumes.</li>
    <li>Street food stalls showcasing regional specialties.</li>
    <li>Music, dance, and ritual performances—often rooted in centuries-old practices.</li>
  </ul>

  <h2 class="text-2xl font-semibold">Attending Respectfully</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Learn a bit about the festival’s meaning before you go.</li>
    <li>Dress appropriately and follow local codes of conduct.</li>
    <li>Support local vendors—your participation helps sustain the culture.</li>
  </ul>

  <div class="rounded-md bg-green-50 p-4 text-green-900">
    <p class="font-medium">Community benefits</p>
    <p>Festivals reinforce social bonds, provide economic opportunities, and keep traditions alive amid modern change.</p>
  </div>
</section>

<footer class="text-gray-700">
  <p>Whether you’re watching lanterns float or dancing in the streets, festivals are a reminder that culture is lived together—not just observed.</p>
</footer>
</article>
    `,
  },
  {
    id: 21,
    title: "Sustainable Living",
    content: "Easy ways to reduce waste and make eco-friendly choices daily.",
    image: "/images/sustainableliving.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Sustainable Living</h1>
  <p class="text-gray-600">Simple shifts that make your lifestyle lighter on the planet while saving money and resources.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    Living sustainably is not about perfection—it’s about making conscious choices that add up over time. From how we shop to what we eat and how we commute, small daily habits can drastically reduce our footprint.
  </p>

  <h2 class="text-2xl font-semibold">Practical Tips</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Carry reusable bags, bottles, and cutlery to avoid single-use plastics.</li>
    <li>Shift to energy-efficient bulbs and appliances at home.</li>
    <li>Compost food scraps to return nutrients to the soil.</li>
  </ul>

  <div class="rounded-md bg-green-50 p-4 text-green-900">
    <p class="font-medium">Mindset Shift</p>
    <p>Sustainability is about progress, not perfection. Even one eco-conscious decision per day has ripple effects.</p>
  </div>
</section>
</article>
    `,
  },

  {
    id: 22,
    title: "Hidden Waterfalls",
    content: "Discovering offbeat waterfalls tucked away in lush forests.",
    image: "/images/hiddenwaterfall.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Hidden Waterfalls</h1>
  <p class="text-gray-600">The thrill of uncovering secluded waterfalls where nature feels untouched and raw.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    Beyond tourist maps, many trails lead to secluded cascades where you can experience water thundering into clear pools, surrounded only by birdsong and forest breeze. These places reward those who wander with patience and curiosity.
  </p>

  <h2 class="text-2xl font-semibold">Travel Notes</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Always trek with proper footwear—trails can be slippery.</li>
    <li>Respect nature: leave no litter and avoid disturbing local wildlife.</li>
    <li>Check seasonal flow—monsoon-fed waterfalls are at their peak beauty.</li>
  </ul>

  <div class="rounded-md bg-blue-50 p-4 text-blue-900">
    <p class="font-medium">Pro Tip</p>
    <p>Go early in the morning for golden light and solitude—you’ll often have the waterfall to yourself.</p>
  </div>
</section>
</article>
    `,
  },

  {
    id: 23,
    title: "Street Art Diaries",
    content: "Colorful murals that bring life to the city walls.",
    image: "/images/streetart.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Street Art Diaries</h1>
  <p class="text-gray-600">How walls become canvases of resistance, hope, and beauty.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    Street art transforms gray alleys into vibrant galleries open to all. Murals and graffiti often tell stories of culture, politics, or collective dreams, giving voice to those who may not own traditional stages.
  </p>

  <h2 class="text-2xl font-semibold">Why Street Art Matters</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>It democratizes art—any passerby becomes an audience.</li>
    <li>Murals preserve local culture and collective memory.</li>
    <li>They spark conversations and invite communities to reimagine spaces.</li>
  </ul>

  <div class="rounded-md bg-rose-50 p-4 text-rose-900">
    <p class="font-medium">Did You Know?</p>
    <p>Some cities now commission street artists to revitalize entire districts, creating “open-air museums.”</p>
  </div>
</section>
</article>
    `,
  },

  {
    id: 24,
    title: "Food Photography",
    content: "Capturing deliciousness with the perfect lighting and angles.",
    image: "/images/foodPhotography.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Food Photography</h1>
  <p class="text-gray-600">The craft of making dishes look as good on screen as they taste on the plate.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    Food photography is about more than snapping a meal—it’s about telling a story through color, texture, and light. A well-captured dish can evoke appetite, culture, and memory in a single frame.
  </p>

  <h2 class="text-2xl font-semibold">Tips for Great Shots</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Use natural light—soft daylight makes colors pop.</li>
    <li>Play with composition—top-down shots for flat dishes, angled shots for layered food.</li>
    <li>Add props: rustic boards, fresh herbs, or cutlery to create context.</li>
  </ul>

  <div class="rounded-md bg-yellow-50 p-4 text-yellow-900">
    <p class="font-medium">Pro Tip</p>
    <p>Less is more—sometimes one garnish or a single fork creates the strongest focal point.</p>
  </div>
</section>
</article>
    `,
  },

  {
    id: 25,
    title: "History Revisited",
    content: "Exploring the stories behind ancient ruins and monuments.",
    image: "/images/historyRevisited.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">History Revisited</h1>
  <p class="text-gray-600">Breathing life into stones and ruins by uncovering the human stories they carry.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    Every monument has a story—wars fought, empires risen, cultures evolved. By revisiting these sites, we don’t just admire architecture; we walk through the echoes of people who once lived, dreamed, and built legacies.
  </p>

  <h2 class="text-2xl font-semibold">Ways to Explore History</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Hire local guides—they often share lesser-known stories.</li>
    <li>Pair ruins with museum visits for deeper context.</li>
    <li>Document your visit—sketch, photograph, or journal impressions.</li>
  </ul>

  <div class="rounded-md bg-gray-50 p-4 text-gray-900">
    <p class="font-medium">Reflection</p>
    <p>History is not only about the past—it informs who we are and how we shape tomorrow.</p>
  </div>
</section>
</article>
    `,
  },
  {
    id: 26,
    title: "Weekend Getaways",
    content: "Quick escapes from the city for peace and adventure.",
    image: "/images/weekendGetaway.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Weekend Getaways</h1>
  <p class="text-gray-600">Recharge with short trips that blend relaxation, nature, and discovery without long travel times.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    Sometimes, the best vacations are the ones that don’t require weeks of planning. Weekend getaways give you a chance to breathe fresh air, enjoy quiet moments, and return energized for the week ahead.
  </p>

  <h2 class="text-2xl font-semibold">Ideas for Quick Escapes</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Drive to a nearby hill station for scenic views and cool breezes.</li>
    <li>Explore historic towns filled with stories and unique culture.</li>
    <li>Book a stay near lakes or forests for tranquility.</li>
  </ul>

  <div class="rounded-md bg-teal-50 p-4 text-teal-900">
    <p class="font-medium">Pro Tip</p>
    <p>Keep a weekend bag ready with essentials—spontaneous trips are often the most memorable.</p>
  </div>
</section>
</article>
    `,
  },

  {
    id: 27,
    title: "Coding Journey",
    content: "Learning how to code and building projects step by step.",
    image: "/images/codingJourney.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Coding Journey</h1>
  <p class="text-gray-600">A beginner’s path from writing “Hello World” to building impactful applications.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    Learning to code is more than just syntax—it’s problem-solving, creativity, and persistence. Each project you build is a step forward in this exciting journey.
  </p>

  <h2 class="text-2xl font-semibold">Steps to Begin</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Start small with simple projects like calculators or to-do lists.</li>
    <li>Learn version control with Git for collaboration and backups.</li>
    <li>Take on challenges like hackathons to grow faster.</li>
  </ul>

  <div class="rounded-md bg-indigo-50 p-4 text-indigo-900">
    <p class="font-medium">Remember</p>
    <p>Every coder starts from zero—patience and practice are the keys to mastery.</p>
  </div>
</section>
</article>
    `,
  },

  {
    id: 28,
    title: "Healthy Recipes",
    content: "Nutritious and tasty meals you can cook at home easily.",
    image: "/images/healtyrecipes.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Healthy Recipes</h1>
  <p class="text-gray-600">Wholesome meals that prove eating healthy can also be delicious and fun.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    Cooking at home gives you control over ingredients and nutrition. Healthy recipes don’t need to be bland—add color, spices, and creativity to make every bite enjoyable.
  </p>

  <h2 class="text-2xl font-semibold">Simple Meal Ideas</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Overnight oats with fresh fruits and nuts.</li>
    <li>Grilled vegetables with quinoa and herbs.</li>
    <li>Homemade smoothies packed with greens and seeds.</li>
  </ul>

  <div class="rounded-md bg-orange-50 p-4 text-orange-900">
    <p class="font-medium">Tip</p>
    <p>Prep ingredients in advance—healthy eating becomes easier when it’s convenient.</p>
  </div>
</section>
</article>
    `,
  },

  {
    id: 29,
    title: "Ocean Wonders",
    content: "Exploring marine life and coral reefs beneath the surface.",
    image: "/images/oceanwonders.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Ocean Wonders</h1>
  <p class="text-gray-600">Dive into the hidden world of marine biodiversity that covers 70% of our planet.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    The ocean holds mysteries that continue to inspire explorers and scientists alike. From vibrant coral reefs to deep-sea creatures, it’s a world waiting to be discovered.
  </p>

  <h2 class="text-2xl font-semibold">What You’ll Discover</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Colorful coral reefs teeming with fish.</li>
    <li>Sea turtles, dolphins, and whales in their natural habitat.</li>
    <li>Unseen deep-sea species adapted to extreme environments.</li>
  </ul>

  <div class="rounded-md bg-blue-50 p-4 text-blue-900">
    <p class="font-medium">Did You Know?</p>
    <p>We’ve explored less than 5% of the world’s oceans—the rest remains a mystery.</p>
  </div>
</section>
</article>
    `,
  },

  {
    id: 30,
    title: "Future of Work",
    content: "AI, automation, and skills needed in tomorrow’s workforce.",
    image: "/images/futureofwork.jpg",
    description: `
<article class="mx-auto max-w-3xl space-y-8 p-6 bg-white rounded-lg shadow">
<header>
  <h1 class="text-3xl font-bold text-gray-900">Future of Work</h1>
  <p class="text-gray-600">Adapting to a rapidly changing workplace shaped by technology and innovation.</p>
  <div class="h-px bg-gray-100"></div>
</header>

<section class="text-gray-800 space-y-4">
  <p>
    The workplace of the future will look very different. With automation, AI, and global connectivity, employees will need flexibility, creativity, and continuous learning to thrive.
  </p>

  <h2 class="text-2xl font-semibold">Skills for the Future</h2>
  <ul class="list-disc pl-5 space-y-2">
    <li>Digital literacy and data-driven decision making.</li>
    <li>Collaboration across cultures and time zones.</li>
    <li>Adaptability to evolving roles and industries.</li>
  </ul>

  <div class="rounded-md bg-purple-50 p-4 text-purple-900">
    <p class="font-medium">Key Insight</p>
    <p>The future belongs to lifelong learners—those who embrace change and grow with it.</p>
  </div>
</section>
</article>
    `,
  },
];

// GET /api/posts/[id]
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return NextResponse.json({ message: "Post not found" }, { status: 404 });
  }

  return NextResponse.json(post);
}
