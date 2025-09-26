// src/components/withNavigation.jsx
import { useNavigate, useParams } from "react-router-dom";

export function withNavigation(Component) {
  return function Wrapped(props) {
    const navigate = useNavigate();
    const params = useParams();
    return <Component {...props} navigate={navigate} params={params} />;
  };
}
