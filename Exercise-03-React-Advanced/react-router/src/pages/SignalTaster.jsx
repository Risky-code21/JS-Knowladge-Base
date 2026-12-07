import useNetworkStatus from "../hooks/useNetworkStatus";

export default function SignalTaster() {
  // Custom hook useNetWorkStatus
  let { isConnect, changedAt } = useNetworkStatus();
  console.log(isConnect);
  console.log(changedAt);

  const dynamicComponent = isConnect ? (
    <>
      <h1>Status: online</h1>
      {/* Peringatan, kita harus selalu mempharsing date ketika bentuknya masih menjadi sebuah object, karena react tidak bisa menampilkan object raw secara langsung kehalaman UI pengguna */}
      <p>
        Last changed:{" "}
        {changedAt ? changedAt.toLocaleTimeString() : "Not changed yet!"}
      </p>
    </>
  ) : (
    <>
      <h1>Status: offline</h1>
      <p>
        Last changed:{" "}
        {changedAt ? changedAt.toLocaleTimeString() : "Not changed yet!"}
      </p>
    </>
  );

  return <>{dynamicComponent}</>;
}
