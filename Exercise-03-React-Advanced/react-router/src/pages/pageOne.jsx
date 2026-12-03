import { useNavigate } from "react-router";

export default function PageOne() {
  const navigate = useNavigate();

  function handleRedirect() {
    navigate({
      pathname: "/page/two",
      hash: "#section-1",
    });
  }

  return (
    <div>
      <h1>Page One</h1>
      <p>Ini adalah halaman page one</p>
      <button style={{ marginTop: 900 }} type="button" onClick={handleRedirect}>
        Redirect ke page two
      </button>
    </div>
  );
}
