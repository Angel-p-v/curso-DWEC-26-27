import Counter from "./components/Counter";

const App = () => {
  // let opciones = 0;

  return (
    <>
      <Counter room={"A-15"} capacity={29} />
      <Counter room={"A-10"} capacity={34} />
    </>
  );
};

export default App;
