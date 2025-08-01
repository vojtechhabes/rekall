import { useRouteError, isRouteErrorResponse } from "react-router";
import Button from "../components/design/Button";
import toast from "react-hot-toast";

const ErrorBoundary = () => {
  const error = useRouteError();

  const handleCopyError = async () => {
    let errorInfo;
    if (isRouteErrorResponse(error)) {
      errorInfo = `Error: ${error.status} - ${error.statusText}\nMessage: ${error.data}`;
    } else {
      errorInfo = `Error: ${
        error instanceof Error ? error.message : "Unknown error"
      }\nStack: ${error instanceof Error ? error.stack : "No stack available"}`;
    }
    errorInfo += `\nURL: ${window.location.href}\nUser Agent: ${
      navigator.userAgent
    }\nLanguage: ${navigator.language}\nScreen Resolution: ${
      window.screen.width
    }x${window.screen.height}\nViewport Size: ${window.innerWidth}x${
      window.innerHeight
    }\nTimestamp: ${new Date().toISOString()}`;

    await navigator.clipboard.writeText(errorInfo);
    toast.success("Error info copied");
  };

  return (
    <main className="box-layout">
      <div className="box-layout__column">
        <h1 className="heading heading--large">
          {isRouteErrorResponse(error) && error.status === 404
            ? "Page not found"
            : "Oops, something went wrong!"}
        </h1>
      </div>
      <div className="box-layout__column">
        <p className="note">
          {isRouteErrorResponse(error) && error.status === 404
            ? "The page you are looking for does not exist."
            : "We encountered an unexpected error while processing your request."}{" "}
          If you think this is a bug, please copy the debug information below
          and report it to the developers.
        </p>
        <section className="actions">
          <Button
            format="normal"
            color="background"
            icon="content_copy"
            onClick={handleCopyError}
          />
          <Button
            icon="home"
            label="Go to home"
            to="/"
            color="primary"
            format="normal"
          />
        </section>
      </div>
    </main>
  );
};

export default ErrorBoundary;
