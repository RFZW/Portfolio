
"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Project } from "../../lib/getProjects"

type Props = {
  projects: Project[]
}

export default function ProjectCarousel({ projects }: Props) {
  const [index, setIndex] = useState(0)

  const next = () => {
    setIndex(prev => (prev + 1) % projects.length)
  }

  const prev = () => {
    setIndex(prev => (prev - 1 + projects.length) % projects.length)
  }

  // Handle empty project list
  if (projects.length === 0) {
    return null
  }

  const left = (index - 1 + projects.length) % projects.length
  const right = (index + 1) % projects.length

  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      <h2 className="text-4xl font-bold mb-16 text-accent">
        Projects
      </h2>

      <div className="relative w-full max-w-6xl flex items-center justify-center">

        {/* Previous Project - Click to go left */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous project"
          className="absolute left-0 opacity-50 scale-90 transition-all duration-500 cursor-pointer hover:opacity-80"
        >
          <ProjectCard project={projects[left]} />
        </button>

        {/* Current Project - Click to open project page */}
        <Link
          href={`/projects?project=${encodeURIComponent(projects[index].id)}`}
          className="z-10 transition-all duration-500 cursor-pointer hover:scale-[1.02]"
        >
          <ProjectCard project={projects[index]} />
        </Link>

        {/* Next Project - Click to go right */}
        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="absolute right-0 opacity-50 scale-90 transition-all duration-500 cursor-pointer hover:opacity-80"
        >
          <ProjectCard project={projects[right]} />
        </button>

      </div>

      {/* Navigation Arrows */}
      <div className="flex gap-10 mt-10">
        <button
          onClick={prev}
          aria-label="Previous project"
          className="text-4xl hover:text-accent"
        >
          ←
        </button>

        <button
          onClick={next}
          aria-label="Next project"
          className="text-4xl hover:text-accent"
        >
          →
        </button>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const imageSrc = project.images && project.images.length > 0
    ? project.images[0]
    : `/${project.id}/${project.id} (1).png`

  return (
    <div className="bg-secondary p-8 rounded-xl shadow-xl max-w-md mx-auto">
      <h3 className="text-2xl font-bold mb-2">
        {project.name}
      </h3>

      <p className="text-sm text-gray-300 mb-4">
        {project.type} • {project.team}
      </p>

      <p className="text-sm mb-6">
        {project.overview}
      </p>

      <div className="w-full h-[220px] relative">
        <Image
          src={imageSrc}
          alt={project.name}
          fill
          className="rounded-lg object-cover"
          onError={(e) => {
            const container = e.currentTarget.parentElement
            if (container) container.style.display = "none"
          }}
        />
      </div>
    </div>
  )
}
