interface LoadingBoxProps {
  message?: string;
}

const LoadingBox = ({ message = "Loading..." }: LoadingBoxProps) => {
  return (
    <div className="loading-box">
      <div className="loading-box__spinner"></div>
      <p className="note">{message}</p>
    </div>
  );
};

export default LoadingBox;
