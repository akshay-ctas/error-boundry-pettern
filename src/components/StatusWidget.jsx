const StatusWidget = () => {
  // eslint-disable-next-line react-hooks/purity
  if (Math.random() < 0.5) {
    throw new Error("State is creshed");
  }
  return (
    <div className="flex flex-col m-2 border border-gray-600 p-2 rounded">
      <h2 className="text-3xl">State</h2>
      <p className="text-xl text-gray-400">Visiter-today: 1234</p>
    </div>
  );
};

export default StatusWidget;
