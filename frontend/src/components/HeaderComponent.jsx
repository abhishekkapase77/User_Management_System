import React from "react";

function HeaderComponent() {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto">
        <a href="/users" className="text-xl font-bold">
          User Management App
        </a>
      </div>
    </header>
  );
}

export default HeaderComponent;
