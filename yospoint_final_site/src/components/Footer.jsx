import React from "react";

export default function Footer({ lang }) {
  return (
    <footer className="bg-blue-900 text-white text-center py-6">
      <p>© {new Date().getFullYear()} YosPoint. All rights reserved.</p>
    </footer>
  );
}
