import { useState, useRef } from "react";

// TODO invalid values alert [ <Modal> ]
// TODO shared className classes

export default function ProjectForm({ handleSubmit, pageChangeAfterCreation }) {
  const titleInput = useRef();
  const descInput = useRef();
  const dueDateInput = useRef();
  const [inputChars, setInputChars] = useState({
    projectTitle: 32,
    projectDesc: 128,
  });

  function handleChange(inputIdentifier, currInput) {
    currInput &&
      setInputChars((prevInputChars) => {
        return {
          ...prevInputChars,
          [inputIdentifier]:
            currInput.current.maxLength - currInput.current.value.length,
        };
      });
  }

  // ? do innego pliku to?
  function validateInput(isCtrlPressed) {
    let userInput = {
      projectId: Date.now().toString(),
      projectTitle: titleInput.current.value,
      projectDesc: descInput.current.value,
      projectDueDate: dueDateInput.current.value,
      projectTasks: [],
    };

    const hasEmptyValue = (userInput) => {
      return Object.values(userInput).some((value) => {
        return value === "";
      });
    };

    const isInvalid = hasEmptyValue(userInput);
    if (isInvalid) {
      // * smth like 'enter valid values! ? maybe <Modal>?'
      console.log("🔥 🔥 🔥 INVALID INPUT VALUES 🔥 🔥 🔥");
    } else {
      // console.log(JSON.stringify(userInput) + "AAAAAAAAAA");
      handleSubmit(userInput);
      pageChangeAfterCreation(isCtrlPressed ? userInput : undefined);
    }
  }

  // TODO poszczegolne inputy moge dac do oddzielnego componentu
  // ^ chociaz bedzie to w chuj upierdliwe z forwardowaniem refow, ze stateami itp wiec chyba pointless

  return (
    <form
      className="absolute flex flex-col w-3/5 gap-4 pl-12 top-1/4"
      onKeyDown={(event) => event.key == "Enter" && event.preventDefault()}
    >
      <div className="relative flex flex-col gap-1">
        <label htmlFor="title" className="font-semibold uppercase text-[17px]">
          Title
        </label>
        <input
          type="text"
          id="title"
          maxLength={32}
          ref={titleInput}
          placeholder="Your Title"
          className="h-8 p-2 pr-8 border-b rounded outline-none focus:border-b-prettydark text-prettydark/80 bg-grayish border-b-solidgray"
          onChange={() => handleChange("projectTitle", titleInput)}
        />
        <small
          className={`absolute bottom-0 select-none right-1 text-prettydark/40
          ${inputChars["projectTitle"] <= 8 ? "text-red-300" : null}`}
        >
          {/* {inputChars["projectTitle"]} */}
          {inputChars["projectTitle"] < 16 ? inputChars["projectTitle"] : null}
        </small>
      </div>

      <div className="relative flex flex-col">
        <label
          htmlFor="description"
          className="font-semibold uppercase text-[17px]"
        >
          Description
        </label>
        <input
          type="text"
          id="description"
          maxLength={128}
          ref={descInput}
          placeholder="Your Description"
          className="h-12 p-2 pr-8 border-b rounded outline-none focus:border-b-prettydark text-prettydark/80 bg-grayish border-b-solidgray"
          onChange={() => handleChange("projectDesc", descInput)}
        />
        <small
          className={`absolute bottom-0 select-none right-1 text-prettydark/40
          ${inputChars["projectDesc"] <= 32 ? "text-red-300" : null}`}
        >
          {/* {inputChars["projectDesc"]} */}
          {inputChars["projectDesc"] < 64 ? inputChars["projectDesc"] : null}
        </small>
      </div>
      <div className="flex flex-col">
        <label
          htmlFor="due-date"
          className="font-semibold uppercase text-[17px]"
        >
          Due Date
        </label>
        <input
          type="date"
          id="due-date"
          ref={dueDateInput}
          className="h-8 p-2 border border-b rounded outline-none text-prettydark/80 bg-grayish border-b-solidgray focus:border-b-prettydark"
        />
      </div>

      <div className="flex flex-row justify-end gap-8">
        <button
          type="reset"
          className="w-1/5 font-medium rounded-sm hover:text-red-600"
        >
          Reset
        </button>
        <button
          type="submit"
          onClick={(e) => {
            e.preventDefault();
            if (e.ctrlKey) {
              // Ctrl + LMB
              validateInput(true);
            } else {
              // LMB
              validateInput(false);
            }
          }}
          className="w-1/5 font-medium rounded-sm hover:animate-pulse bg-prettydark text-whiteish"
        >
          Save
        </button>
      </div>
    </form>
  );
}
