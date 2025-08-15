import { useState } from "react";

import Main from "./components/Main";
import Sidebar from "./components/Sidebar";
import ProjectForm from "./components/ProjectForm";
import LandingPage from "./components/LandingPage";
import Project from "./components/Project";

// TODO podswietlenie SidebarProjects Projektu, kiedy zostal on wybrany
// TODO wyswietlenie <modal>'u z zapytaniem, czy na pewno uzytkownik chce usunac Projekt
// TODO form reset <button> nie dziala

// FIX przy handlowaniu taskow [add / del task, del project] -> podwojny render, napraw to

// addedProjects = [{..., [[s, id], [s, id], ...]}, {..., [[s, id], [s, id], ...]}, ...]
// addedProjects = [{
//   projectId: Date.now().toString(),        <-- //^ taskId done the same way
//   projectTitle: string,
//   projectDescription: string,
//   projectDueDate: date,
//   projectTasks: [[string, taskId], [string, taskId], ...]
// },
// {
//   projectId: Date.now().toString(),
//   projectTitle: string,
//   projectDescription: string,
//   projectDueDate: date,
//   projectTasks: [[string, taskId], [string, taskId], ...]
// }]

function App() {
  const [addedProjects, setAddedProjects] = useState([]);
  const [displayedContent, setDisplayedContent] = useState({
    displayed: undefined, // ^ landing page - undefined, projectForm - null, project - {project} Object
  });

  function testValues() {
    setAddedProjects((prevProjects) => {
      return [
        ...prevProjects,
        {
          projectId: "1731947740204",
          projectTitle: "Things to do today",
          projectDesc: "Things I have to do today",
          projectDueDate: "2024-11-03",
          projectTasks: [
            ["bark 10 times", "1731948120569"],
            ["ragebait people on the internet", "1731948131313"],
            ["drink water", "1731948144977"],
          ],
        },
        {
          projectId: "1731947703715",
          projectTitle: "Sigma activities",
          projectDesc: "ALWAYS BE A SIGMA",
          projectDueDate: "2024-05-25",
          projectTasks: [
            ["beep boop", "1731948077939"],
            ["clean windows", "1731948087910"],
            ["eat banana", "1731948092650"],
          ],
        },
        {
          projectId: "1731947752719",
          projectTitle: "Cat shenanigans",

          projectDesc: "Cat: 'meow meow meow meow'",
          projectDueDate: "2024-01-09",
          projectTasks: [
            ["be silly for 2 minutes", "1731948219353"],
            ["yippe yayy", "1731948222342"],
            ["say the n-word", "1731948230561"],
          ],
        },
      ];
    });
  }

  function createProject(newProject) {
    console.log("Newly Added Project: ", newProject);

    setAddedProjects((prevProjects) => {
      return [...prevProjects, newProject];
    });
  }

  function handleOperation(projectId, task, operation) {
    function changeTasks(project) {
      // * sam wpadlem na ten pomysl z dodawaniem taskow, do konca nie wiedzialem jak moje mysli przelac na kod, i love gpt
      if (operation === "addTask") {
        return {
          ...project,
          projectTasks: [...project.projectTasks, task],
        };
      } else if (operation === "removeTask") {
        // * glowilem sie nad tym godzine, gpt pomogl znow XD
        //  delete project.projectTasks[project.projectTasks.findIndex(projectTask => projectTask.indexOf(task[1]))] --> // !ŹLE
        // ! 'Do not use delete in React state updates. It mutates the object and doesn’t return a usable result'
        return {
          ...project,
          projectTasks: project.projectTasks.filter(
            (projectTask) => projectTask[1] !== task[1]
          ),
        };
      }
    }

    setAddedProjects((prevProjects) => {
      const updatedProjects =
        operation === "removeProject"
          ? prevProjects.filter((project) => project.projectId !== projectId) // * zajebiste, .filter() automatycznie tworzy shallow copy
          : prevProjects.map((project) =>
              project.projectId === projectId ? changeTasks(project) : project
            );

      const updatedSelectedProject = updatedProjects.find(
        (project) => project.projectId === projectId
      );
      handleDisplayedContent(updatedSelectedProject);

      return updatedProjects;
    });
  }

  function handleDisplayedContent(content) {
    setDisplayedContent((prev) => {
      return {
        ...prev,
        displayed: content,
      };
    });
  }

  let content;

  if (displayedContent.displayed === undefined) { // Starting page
    console.log("🔥🔥addedProjects🔥🔥: " + JSON.stringify(addedProjects));
    content = (
      <LandingPage
        handleClick={() => {
          handleDisplayedContent(null);
          testValues();
        }}
      />
    );
  } else if (displayedContent.displayed === null) { // Project form
    console.log("🔥addedProjects🔥: " + JSON.stringify(addedProjects));
    content = (
      <Main styles="flex flex-row relative h-screen grow">
        <ProjectForm
          handleSubmit={createProject}
          pageChangeAfterCreation={handleDisplayedContent}
        />
      </Main>
    );
  } else if (typeof displayedContent.displayed === "object") { // Selected project
    console.log(
      "🔥displayed Project🔥" + JSON.stringify(displayedContent.displayed)
    );
    content = (
      <Main styles="flex flex-row relative h-screen grow">
        <Project
          project={displayedContent.displayed}
          handleOperation={handleOperation}
        />
      </Main>
    );
  }

  return (
    <div className="flex flex-row">
      <Sidebar
        projects={addedProjects}
        handleClick={handleDisplayedContent}
        displayProject={handleDisplayedContent}
        selectedProject={displayedContent.displayed}
      />

      {/* debugging */}
      {/* <p className="absolute h-16 max-w-5xl text-2xl whitespace-normal bg-orange-300 text-wrap left-4 ">
        {JSON.stringify(addedProjects)}
      </p> */}

      {/* {isOnMainPage ? (
        // ! change when app is finished
        // <LandingPage handleClick={() => setIsOnMainPage(false)} />
        <LandingPage
          handleClick={() => {
            setIsOnMainPage(false);
            testValues();
          }}
        />
      ) : (
        <Main styles="flex flex-row relative h-screen grow">
          {isDisplayingProject ? (
            <Project
              project={selectedProject}
              handleOperation={handleOperation}
            />
          ) : (
            <ProjectForm handleSubmit={createProject} />
          )}
        </Main>
      )} */}

      {content}
    </div>
  );
}

export default App;
