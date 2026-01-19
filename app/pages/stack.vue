<template>
  <div class="min-h-screen w-full bg-slate-50 dark:bg-slate-900 overflow-hidden relative pt-24">
    <div class="absolute top-28 left-8 z-10 pointer-events-none">
      <h1 class="text-4xl font-display font-bold text-gray-900 dark:text-white">/stack</h1>
      <p class="text-gray-500">Knowledge Graph</p>
    </div>

    <div ref="graphContainer" class="w-full h-[calc(100vh-6rem)] cursor-move"></div>
  </div>
</template>

<script setup lang="ts">
import * as d3 from 'd3'

const graphContainer = ref<HTMLElement | null>(null)

const nodes = [
  // Core
  { id: "Houleymatou", group: 0, r: 40, img: "/assets/images/headshot.jpg" },
  
  // Backend Cluster
  { id: "Backend", group: 2, r: 25, img: "" },
  { id: "Java", group: 2, r: 20, img: "https://cdn.simpleicons.org/java" },
  { id: "Spring", group: 2, r: 20, img: "https://cdn.simpleicons.org/spring" },
  { id: "Python", group: 2, r: 20, img: "https://cdn.simpleicons.org/python" },
  { id: "Odoo", group: 2, r: 25, img: "https://cdn.simpleicons.org/odoo" },
  { id: "NestJS", group: 2, r: 20, img: "https://cdn.simpleicons.org/nestjs" },
  { id: "NodeJS", group: 2, r: 20, img: "https://cdn.simpleicons.org/nodedotjs" },
  { id: "PostgreSQL", group: 2, r: 20, img: "https://cdn.simpleicons.org/postgresql" },

  // Frontend Cluster
  { id: "Frontend", group: 1, r: 25, img: "" },
  { id: "Vue", group: 1, r: 20, img: "https://cdn.simpleicons.org/vuedotjs" },
  { id: "Nuxt", group: 1, r: 20, img: "https://cdn.simpleicons.org/nuxtdotjs" },
  { id: "Angular", group: 1, r: 20, img: "https://cdn.simpleicons.org/angular" },
  { id: "React", group: 1, r: 20, img: "https://cdn.simpleicons.org/react" },
  { id: "Tailwind", group: 1, r: 18, img: "https://cdn.simpleicons.org/tailwindcss" },

  // DevOps/Infra Cluster
  { id: "DevOps", group: 3, r: 25, img: "" },
  { id: "Docker", group: 3, r: 20, img: "https://cdn.simpleicons.org/docker" },
  { id: "Terraform", group: 3, r: 18, img: "https://cdn.simpleicons.org/terraform" },
  { id: "Linux", group: 3, r: 20, img: "https://cdn.simpleicons.org/linux" },
  { id: "Azure", group: 3, r: 18, img: "https://cdn.simpleicons.org/microsoftazure" },
]

const links = [
  { source: "Houleymatou", target: "Frontend" },
  { source: "Houleymatou", target: "Backend" },
  { source: "Houleymatou", target: "DevOps" },

  { source: "Frontend", target: "Vue" },
  { source: "Vue", target: "Nuxt" },
  { source: "Frontend", target: "Angular" },
  { source: "Frontend", target: "React" },
  { source: "Frontend", target: "Tailwind" },

  { source: "Backend", target: "Java" },
  { source: "Java", target: "Spring" },
  { source: "Backend", target: "Python" },
  { source: "Python", target: "Odoo" },
  { source: "Backend", target: "NestJS" },
  { source: "Backend", target: "NodeJS" },
  { source: "Backend", target: "PostgreSQL" },

  { source: "DevOps", target: "Docker" },
  { source: "DevOps", target: "Terraform" },
  { source: "DevOps", target: "Linux" },
  { source: "DevOps", target: "Azure" },

  { source: "Odoo", target: "PostgreSQL" },
  { source: "Spring", target: "PostgreSQL" },
]

onMounted(() => {
  if (!graphContainer.value) return

  const width = window.innerWidth
  const height = window.innerHeight

  const simulation = d3.forceSimulation(nodes)
    .force("link", d3.forceLink(links).id(d => d.id).distance(100))
    .force("charge", d3.forceManyBody().strength(-400))
    .force("center", d3.forceCenter(width / 2, height / 2))
    .force("collide", d3.forceCollide().radius(d => d.r + 15))

  const svg = d3.select(graphContainer.value)
    .append("svg")
    .attr("width", width)
    .attr("height", height)
    .attr("viewBox", [0, 0, width, height])

  // Links
  const link = svg.append("g")
    .attr("stroke", "#cbd5e1") // Light slate
    .attr("stroke-opacity", 0.6)
    .selectAll("line")
    .data(links)
    .join("line")
    .attr("stroke-width", 1)

  // Nodes Group
  const node = svg.append("g")
    .selectAll("g")
    .data(nodes)
    .join("g")
    .call(d3.drag()
      .on("start", dragstarted)
      .on("drag", dragged)
      .on("end", dragended))

  node.append("circle")
    .attr("r", d => d.r)
    .attr("fill", "#ffffff")
    .attr("stroke", d => {
      if (d.group === 0) return "#14b8a6" // Teal
      if (d.group === 1) return "#a78bfa" // Lavender
      if (d.group === 2) return "#fbbf24" // Amber
      return "#94a3b8" // Slate
    })
    .attr("stroke-width", 3)

  node.append("image")
    .attr("xlink:href", d => d.img || "")
    .attr("x", d => -d.r + (d.r * 0.3))
    .attr("y", d => -d.r + (d.r * 0.3))
    .attr("width", d => d.r * 1.4)
    .attr("height", d => d.r * 1.4)
    .attr("visibility", d => d.img ? "visible" : "hidden")
    .style("pointer-events", "none")

  node.append("text")
    .text(d => d.img ? "" : d.id)
    .attr("dy", 5)
    .attr("text-anchor", "middle")
    .attr("fill", "#334155")
    .attr("font-family", "Outfit, sans-serif")
    .attr("font-size", "10px")
    .attr("font-weight", "bold")
    .style("pointer-events", "none")

  node.append("text")
    .text(d => d.id)
    .attr("y", d => d.r + 15)
    .attr("text-anchor", "middle")
    .attr("fill", "#64748b")
    .attr("font-size", "10px")
    .attr("font-family", "Outfit, sans-serif")
    .style("opacity", 0.8)
    .style("pointer-events", "none")

  simulation.on("tick", () => {
    link
      .attr("x1", d => d.source.x)
      .attr("y1", d => d.source.y)
      .attr("x2", d => d.target.x)
      .attr("y2", d => d.target.y)

    node
      .attr("transform", d => `translate(${d.x},${d.y})`)
  })

  function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart()
    d.fx = d.x
    d.fy = d.y
  }

  function dragged(event, d) {
    d.fx = event.x
    d.fy = event.y
  }

  function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0)
    d.fx = null
    d.fy = null
  }
})

useHead({
  title: '/stack - Houleymatou Diallo'
})
</script>