import Input from "../components/design/Input";

const Login = () => {
  return (
    <>
      <div className="box-layout__column">
        <h1 className="heading heading--large">Welcome back!</h1>
        <p>Good to see you again! Please log in to access your flashcards.</p>
      </div>
      <div className="box-layout__column">
        <form className="form">
          <Input type="text" label="Email" icon="email" name="email" />
          <Input type="password" label="Password" icon="lock" name="password" />
          <button className="button button--primary">Log in</button>
        </form>
      </div>
    </>
  );
};

export default Login;
