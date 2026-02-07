import React from "react";
export default function App() {
  let [values, setvalues] = React.useState([]);

  function handle(formData) {
    const disp = formData.get("text");
    setvalues((values) => [...values, disp]);
    //req 1 send this request to node
    fetch("http://localhost:5000/save", {
      //send req to node server at /save
      method: "POST", //post request
      headers: { "Content-Type": "application/json" }, //tells node this is a json data
      body: JSON.stringify({ value: disp }), //converts JS to JSON
    });
  }
  let vaElem = values.map((elem) => (
    <ul>
      <li
        onClick={() => {//req3 sent to node to delete
          fetch(`http://localhost:5000/data/${elem}`, {
            method: "DELETE",
          }).then(() => {
            setvalues(values.filter((v) => v !== elem));
          });
        }}
      >
        {elem}
      </li>
    </ul>
  ));
  //req2 here we are creating route. this goes to nodejs
  React.useEffect(() => {
    fetch("http://localhost:5000/data") //this will return promise
      .then((res) => res.json())
      .then((data) => setvalues(data.map((d) => d.value)));
  }, []);
  return (
    <>
      <main>
        <form action={handle}>
          <input type="text" placeholder="enter text" name="text"></input>
          <button>Submit</button>
        </form>
        <h2>{vaElem}</h2>
      </main>
    </>
  );
}
