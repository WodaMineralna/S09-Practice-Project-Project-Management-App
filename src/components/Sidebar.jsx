import SidebarProjects from "./SidebarProjects";

export default function Sidebar({ projects, handleClick, displayProject, selectedProject }) {

  let highlightedProject
  if(selectedProject) {
    highlightedProject = projects.find((project) => project.projectId === selectedProject.projectId)
  }

  return (
    <aside className="relative inset-0 flex flex-col h-screen gap-16 rounded-tr-3xl bg-prettydark top-12 w-96">
      <h3 className="mt-16 text-4xl font-bold text-center uppercase text-stone-300">
        Your Projects
      </h3>
      <button
        className="w-1/3 h-12 ml-8 rounded-lg hover:animate-pulse text-zinc-200 bg-stone-600 hover:bg-solidgray hover:text-whiteish hover:font-medium"
        onClick={() => handleClick(null)}
      >
        + Add Project
      </button>
      <section className="flex flex-col items-center justify-center gap-3 font-medium">
        <SidebarProjects
          projects={projects}
          handleProjectClick={displayProject}
          selectedProject={highlightedProject}
        />
      </section>
    </aside>
  );
}
