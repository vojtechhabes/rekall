import Folder from "../components/design/Folder";

const Dashboard = () => {
  return (
    <>
      <h2 className="heading heading--large">Suggested sets</h2>

      <h2 className="heading heading--large">My library</h2>

      <h3 className="heading heading--medium">Folders</h3>

      <ul className="folder-list">
        <li>
          <Folder name="Folder 1" />
        </li>
        <li>
          <Folder name="Folder 2" />
        </li>
        <li>
          <Folder name="Folder 3" />
        </li>
        <li>
          <Folder name="Folder 4" />
        </li>
        <li>
          <Folder name="Folder 5" />
        </li>
      </ul>

      <h3 className="heading heading--medium">Sets</h3>
    </>
  );
};

export default Dashboard;
