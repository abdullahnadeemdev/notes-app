import { useState } from "react";

const Form = ({ show, array }) => {
  const [title2, setTitle] = useState("Title");
  const [content2, setContent] = useState("");
  let [num2, setNum] = useState(3);

  function handleFormChange(e) {
    setTitle(e.target.value);
    setContent(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    setNum(++num2);
    // console.log("check123", e.target);
    // setArray((prev) => [
    //   ...prev,
    //   { num: num2, title: title2, content: content2 },
    // ]);
    console.log(array);
    console.log(num2);
  }
  return (
    <>
      <div style={{ display: show }}>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Enter Details
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              name="inpTitle"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Enter Title
            </label>
            <input
              type="text"
              id="inpTitle"
              placeholder={title2}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              name="inpText"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Enter Text
            </label>
            <textarea
              id="inpText"
              placeholder="Type here..."
              rows="4"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
            ></textarea>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              //   onClick={setArray}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </>
  );
};
export default Form;
