import React from "react";
import UserProfile from "./components/UserProfile";
import StatusWidget from "./components/StatusWidget";
import ErrorBouandary from "./components/ErrorBoundary";
import Error from "./components/Error";

const App = () => {
  return (
    <div className="flex flex-col items-center m-3 space-y-2">
      <h2 className="text-4xl">Dashboard</h2>
      <div className="flex space-x-3">
        <UserProfile />
        <ErrorBouandary fallback={Error}>
          <StatusWidget />
        </ErrorBouandary>
      </div>
    </div>
  );
};

export default App;
