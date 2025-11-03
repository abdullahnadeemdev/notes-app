const Notes = ({ title, content }) => {
  //   console.log("A1", title);
  //   console.log("B2", content);
  return (
    <>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-10 pb-2">{content}</p>
    </>
  );
};
export default Notes;
