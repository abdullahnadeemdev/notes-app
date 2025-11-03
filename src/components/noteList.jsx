import { NavLink } from "react-router";
import Notes from "./notes";
import { useState } from "react";

const NoteList = ({ array }) => {
  const [active, setActive] = useState(false);
  function handleClick() {
    active ? setActive(false) : setActive(true);
  }
  console.log("noteList", array);
  return (
    <>
      {array && array.length > 0 ? (
        <div>
          {array.map((ele) => (
            <div className="mx-5  p-2">
              <div
                onClick={handleClick}
                className=" bg-amber-200 border-2 rounded-lg py-2 font-extrabold text-xl px-3 hover:cursor-pointer hover:bg-amber-100"
              >
                {active ? (
                  <Notes title={ele.title} content={ele.content} />
                ) : (
                  <span className="flex flex-row gap-2">
                    <p>{ele.num}.</p>
                    <p>{ele.title}</p>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>The list is empty</p>
      )}
    </>
  );
};
export default NoteList;
