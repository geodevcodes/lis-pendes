import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div>
      <p>404</p>
      <p>Page not Found</p>
      <p>
        Go to back<Link to="/">Home</Link>.
      </p>
    </div>
  );
};

export default NotFound;
