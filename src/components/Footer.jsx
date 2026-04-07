const Footer = () => {
  return (
    <footer className="mt-20 py-6 text-center border-t border-gray-700">
      
      <p className="text-gray-400">
        © {new Date().getFullYear()} Aman Agrahari. All rights reserved.
      </p>

      <p className="text-gray-500 text-sm mt-2">
        Built with ❤️ using React & Tailwind CSS
      </p>

    </footer>
  );
};

export default Footer;