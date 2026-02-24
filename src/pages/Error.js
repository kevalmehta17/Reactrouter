import MainNavigation from "../components/MainNavigation";

function ErrorPage() {
  return (
    <>
      <MainNavigation />
      <main>
        <h1>An error occurred!</h1>
        <p>Something went wrong. Please try again later.</p>
      </main>{" "}
    </>
  );
}
export default ErrorPage;