import { NavLink } from "react-router";
import NoteList from "./noteList";
import Form from "./form";
import { createContext, useState } from "react";

const Home = () => {
  const [active, setActive] = useState(false);
  const [show, setShow] = useState("none");
  const [arr, setArr] = useState([
    { num: 1, title: "Item 1", content: "lorem ipsum" },
    { num: 2, title: "Item 2", content: "lorem ipsum 2" },
    { num: 3, title: "Item 3", content: "lorem ipsum 3" },
  ]);

  function handleNote() {
    active ? setActive(false) : setActive(true);
    active ? setShow("none") : setShow("block");
  }

  console.log("value check", arr);
  return (
    <div className="py-2  px-4">
      <div className="flex justify-between items-center ">
        <div className="font-extrabold text-3xl  hover:cursor-pointer ">
          Notes
        </div>
        <button
          onClick={handleNote}
          className="bg-blue-300 pb-0.5 mt=1 h-7 w-7 rounded-sm hover:cursor-pointer hover:font-bold hover:bg-blue-400 "
        >
          +
        </button>
      </div>
      <div className="flex items-center justify-center pb-5">
        <input
          className="border rounded-full w-2/3 p-2 pl-3 bg-gray-400 text-black"
          placeholder="search"
          type="text"
          name="searchBar"
          id="searchBar"
        />
      </div>
      {active ? (
        <>
          <Form show={show} array={arr} setArr={setArr} />
        </>
      ) : (
        <NoteList array={arr} />
      )}
    </div>
  );
};

export default Home;
