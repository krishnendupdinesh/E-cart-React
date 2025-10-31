import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-10 border-t border-gray-300">
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* About */}
        <div>
          <h3 className="text-lg font-semibold text-grey-700 mb-2">Daily Cart</h3>
          <p className="text-sm">
            Designed and built with all the love in the world by the Luminar team with the help of our community.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-grey-700 mb-2">Links</h4>
          <ul className="space-y-1 text-sm">
            <li>Landing Page</li>
            <li>Home Page</li>
            <li>History Page</li>
          </ul>
        </div>

        {/* Guides */}
        <div>
          <h4 className="font-semibold text-grey-700 mb-2">Guides</h4>
          <ul className="space-y-1 text-sm">
            <li>React</li>
            <li>Bootstrap</li>
            <li>React Router</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-grey-700 mb-2">Contact Us</h4>
          <input
            type="email"
            placeholder="Enter Your Email Here..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-grey-500 outline-none text-sm"
          />
        </div>
      </div>

      <div className="bg-gray-200 text-center py-3 text-sm text-gray-600">
        © 2025 Daily Cart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
