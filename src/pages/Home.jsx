import MyButton from "../components/MyButton";

function Home() {
  return (
    <div>
      <h2>Home Page</h2>

      <MyButton text="Save" />
      <MyButton text="Delete" />
      <MyButton text="Update" />
    </div>
  );
}

export default Home;
