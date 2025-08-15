export default function SidebarProjects({
  projects,
  handleProjectClick,
  selectedProject,
}) {
  // console.log("Test in <SidebarProjects />: " + JSON.stringify(projects));

  return projects.map((project, index) => (
    <button
      className={`w-4/5 h-8 pl-2 font-normal text-left text-zinc-100 ${
        selectedProject && selectedProject.projectId === project.projectId
          ? "bg-stone-700"
          : "hover:bg-stone-700 bg-prettydark"
      }`}
      key={index}
      onClick={() => handleProjectClick(project)}
    >
      {project.projectTitle}
    </button>
  ));
}
